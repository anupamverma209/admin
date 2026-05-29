import { useContext, useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const CMS = () => {
  const { admintoken } = useContext(AuthContext);
  const [bannerImage, setBannerImage] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [bannerText, setBannerText] = useState("");
  const [originalCms, setOriginalCms] = useState(null);
  const [aboutUs, setAboutUs] = useState({
    title: "",
    content: "",
    stats: { years: "", customers: "", pieces: "", generations: "" },
    mission: "",
    vision: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCMS = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_CMS);
        const data = await res.json();

        if (res.ok && data.success && data.data) {
          const cms = data.data;
          setOriginalCms(cms);
          setBannerText(cms.homepageBannerText);
          setAboutUs({
            title: cms.aboutUsTitle,
            content: cms.aboutUsContent,
            stats: {
              years: cms.stats.yearsOfExcellence,
              customers: cms.stats.happyCustomers,
              pieces: cms.stats.piecesCreated,
              generations: cms.stats.generations,
            },
            mission: cms.mission,
            vision: cms.vision,
          });
          setBannerImage(cms.homepageBannerImage.url);
        }
      } catch (err) {
        console.error("GET CMS error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCMS();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBannerImage(URL.createObjectURL(file));
      setBannerFile(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("homepageBannerText", bannerText);
    formData.append("aboutUsTitle", aboutUs.title);
    formData.append("aboutUsContent", aboutUs.content);
    formData.append("yearsOfExcellence", aboutUs.stats.years);
    formData.append("happyCustomers", aboutUs.stats.customers);
    formData.append("piecesCreated", aboutUs.stats.pieces);
    formData.append("generations", aboutUs.stats.generations);
    formData.append("mission", aboutUs.mission);
    formData.append("vision", aboutUs.vision);
    if (bannerFile) formData.append("homepageBannerImage", bannerFile);

    try {
      const res = await fetch(auth.ADMIN_UPDATE_CMS, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("CMS updated successfully.");
        setOriginalCms(data.data);
        setBannerImage(data.data.homepageBannerImage.url);
        setBannerFile(null);
      } else {
        alert(data.message || "Update failed.");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Error updating CMS.");
    }
  };

  const handleEditClick = () => {
    if (!originalCms) return;
    setBannerText(originalCms.homepageBannerText);
    setAboutUs({
      title: originalCms.aboutUsTitle,
      content: originalCms.aboutUsContent,
      stats: {
        years: originalCms.stats.yearsOfExcellence,
        customers: originalCms.stats.happyCustomers,
        pieces: originalCms.stats.piecesCreated,
        generations: originalCms.stats.generations,
      },
      mission: originalCms.mission,
      vision: originalCms.vision,
    });
    setBannerImage(originalCms.homepageBannerImage.url);
    setBannerFile(null);
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-10">Loading CMS data…</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-10">
        <h2 className="text-3xl font-bold text-[#0f2c5c]">CMS Management</h2>

        <form onSubmit={handleSave} className="space-y-8 bg-white p-6 rounded shadow">
          <div>
            <label className="block text-xl font-semibold mb-3">Homepage Banner Image</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="border px-3 py-2 rounded w-full" />
            {bannerImage && (
              <img src={bannerImage} alt="Banner Preview" className="mt-4 rounded shadow w-full max-h-64 object-cover" />
            )}
          </div>

          <div>
            <label className="block text-xl font-semibold mb-3">Homepage Banner Text</label>
            <input
              type="text"
              value={bannerText}
              onChange={(e) => setBannerText(e.target.value)}
              className="w-full border rounded px-4 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-xl font-semibold mb-3">About Us Title</label>
            <input
              type="text"
              value={aboutUs.title}
              onChange={(e) => setAboutUs({ ...aboutUs, title: e.target.value })}
              className="w-full border rounded px-4 py-2"
              required
            />

            <label className="block mt-6 text-xl font-semibold mb-3">About Us Content</label>
            <textarea
              rows={6}
              value={aboutUs.content}
              onChange={(e) => setAboutUs({ ...aboutUs, content: e.target.value })}
              className="w-full border rounded px-4 py-2"
              required
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              <StatInput label="Years of Excellence" value={aboutUs.stats.years} onChange={(val) => setAboutUs((p) => ({ ...p, stats: { ...p.stats, years: val } }))} />
              <StatInput label="Happy Customers" value={aboutUs.stats.customers} onChange={(val) => setAboutUs((p) => ({ ...p, stats: { ...p.stats, customers: val } }))} />
              <StatInput label="Pieces Created" value={aboutUs.stats.pieces} onChange={(val) => setAboutUs((p) => ({ ...p, stats: { ...p.stats, pieces: val } }))} />
              <StatInput label="Generations" value={aboutUs.stats.generations} onChange={(val) => setAboutUs((p) => ({ ...p, stats: { ...p.stats, generations: val } }))} />
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              <div className="bg-gray-100 p-4 rounded">
                <h4 className="text-lg font-semibold mb-2 text-blue-700">Our Mission</h4>
                <textarea
                  rows={4}
                  value={aboutUs.mission}
                  onChange={(e) => setAboutUs({ ...aboutUs, mission: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div className="bg-gray-100 p-4 rounded">
                <h4 className="text-lg font-semibold mb-2 text-blue-700">Our Vision</h4>
                <textarea
                  rows={4}
                  value={aboutUs.vision}
                  onChange={(e) => setAboutUs({ ...aboutUs, vision: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow">
            💾 Save CMS Content
          </button>
        </form>

        {originalCms && (
          <div className="bg-white p-6 rounded shadow space-y-6 relative">
            <h3 className="text-xl font-semibold text-gray-700">Live Preview</h3>
           

            {originalCms.homepageBannerImage?.url && (
              <div className="space-y-2">
                <img src={originalCms.homepageBannerImage.url} alt="Banner Preview" className="w-full rounded shadow" />
                <div className="text-lg text-center font-semibold text-orange-700">{originalCms.homepageBannerText}</div>
              </div>
            )}
            <div>
              <h4 className="text-2xl font-bold text-orange-600 mb-2">{originalCms.aboutUsTitle}</h4>
              <p className="whitespace-pre-line text-gray-700">{originalCms.aboutUsContent}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-center">
                <StatBox label="Years of Excellence" value={originalCms.stats.yearsOfExcellence} />
                <StatBox label="Happy Customers" value={originalCms.stats.happyCustomers} />
                <StatBox label="Pieces Created" value={originalCms.stats.piecesCreated} />
                <StatBox label="Generations" value={originalCms.stats.generations} />
              </div>
              <div className="grid sm:grid-cols-2 gap-6 mt-6">
                <div className="bg-gray-100 p-4 rounded">
                  <h4 className="font-semibold text-blue-700">Our Mission</h4>
                  <p className="text-gray-700 mt-2">{originalCms.mission}</p>
                </div>
                <div className="bg-gray-100 p-4 rounded">
                  <h4 className="font-semibold text-blue-700">Our Vision</h4>
                  <p className="text-gray-700 mt-2">{originalCms.vision}</p>
                </div>
              </div>
              <div className="text-sm text-center text-gray-500 mt-6">Crafted with ❤️ by artisans across India.</div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

const StatInput = ({ label, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
    <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-full border rounded px-3 py-2" required />
  </div>
);

const StatBox = ({ label, value }) => (
  <div className="bg-gray-100 p-4 rounded shadow">
    <div className="text-2xl font-bold text-orange-600">{value}</div>
    <div className="text-sm mt-1 text-gray-600">{label}</div>
  </div>
);

export default CMS;

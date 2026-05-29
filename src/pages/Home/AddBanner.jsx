import React, { useContext, useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { Switch } from "@headlessui/react";
import { Trash2, Edit2, Loader2 } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";
import { toast } from "react-hot-toast";

const bannerTypes = ["Homepage", "Sale", "Festival", "NewArrival", "Other"];
const linkTypes = ["Product", "Category", "Coupon", "Custom"];

const AddBanner = () => {
  const [banners, setBanners] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    coverImage: null,
    coverImageURL: "",
    backgroundImage: null,
    backgroundImageURL: "",
    linkType: "Custom",
    button: "",
    isActive: true,
    bannerType: "Homepage",
  });

  const { admintoken } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editId, setEditId] = useState(null);
  const [loadingAction, setLoadingAction] = useState(null); // 'submit' | 'delete-{index}' | null

  const fetchBanners = async () => {
    try {
      const res = await fetch(auth.ADMIN_GET_ALL_BANNER, {
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const data = await res.json();

      if (res.ok && data.success) {
        const formatted = data.banners.map((bn) => ({
          ...bn,
          coverImageURL: bn.coverImage?.url || "",
          backgroundImageURL: bn.backgroundImage?.url || "",
          coverImage: null,
          backgroundImage: null,
        }));
        setBanners(formatted);
      } else {
        toast.error(data.message || "Failed to fetch banners.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error loading banners.");
    }
  };

  useEffect(() => {
    if (admintoken) fetchBanners();
  }, [admintoken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        [type]: file,
        [`${type}URL`]: URL.createObjectURL(file),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingAction("submit");

    if (
      !formData.title ||
      !formData.button ||
      (!formData.coverImageURL && !formData.coverImage) ||
      (!formData.backgroundImageURL && !formData.backgroundImage)
    ) {
      toast.error("Title, Images, and Button are required.");
      setLoadingAction(null);
      return;
    }

    const payload = new FormData();
    Object.entries(formData).forEach(([k, v]) => {
      if (v !== null && k !== "coverImageURL" && k !== "backgroundImageURL")
        payload.append(k, v);
    });

    try {
      const url = isEditing
        ? `${auth.ADMIN_UPDATE_BANNER}/${editId}`
        : auth.ADMIN_CREATE_BANNER;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${admintoken}` },
        body: payload,
      });
      const result = await res.json();

      if (res.ok && result.success) {
        toast.success(isEditing ? "Banner updated!" : "Banner added!");
        setIsEditing(false);
        setEditIndex(null);
        setEditId(null);
        setFormData({
          title: "",
          subtitle: "",
          description: "",
          coverImage: null,
          coverImageURL: "",
          backgroundImage: null,
          backgroundImageURL: "",
          linkType: "Custom",
          button: "",
          isActive: true,
          bannerType: "Homepage",
        });
        fetchBanners();
      } else {
        toast.error(result.message || "Failed to save banner.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error! Please try again.");
    } finally {
      setLoadingAction(null);
    }
  };

  const handleEdit = (index) => {
    const bn = banners[index];
    setFormData({
      ...bn,
      coverImage: null,
      backgroundImage: null,
    });
    setIsEditing(true);
    setEditIndex(index);
    setEditId(bn._id);
  };

  const handleDelete = async (index) => {
    const bn = banners[index];
    if (!window.confirm("Delete this banner?")) return;

    setLoadingAction(`delete-${index}`);

    try {
      const res = await fetch(`${auth.ADMIN_DELETE_BANNER}/${bn._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const result = await res.json();

      if (res.ok && result.success) {
        toast.success("Banner deleted!");
        fetchBanners();
      } else {
        toast.error(result.message || "Failed to delete banner.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting banner.");
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-xl">
        <h1 className="text-2xl font-bold mb-4">
          {isEditing ? "Edit Banner" : "Add Banner"}
        </h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <input
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            name="subtitle"
            placeholder="Subtitle"
            value={formData.subtitle}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="border p-2 rounded"
            rows={2}
            maxLength={500}
          />
          <label className="font-semibold">Side Image *</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageUpload(e, "coverImage")}
          />
          {formData.coverImageURL && (
            <img
              src={formData.coverImageURL}
              alt="Cover"
              className="h-32 w-full object-cover rounded"
            />
          )}
          <label className="font-semibold">Background Image *</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageUpload(e, "backgroundImage")}
          />
          {formData.backgroundImageURL && (
            <img
              src={formData.backgroundImageURL}
              alt="Background"
              className="h-32 w-full object-cover rounded"
            />
          )}
          <select
            name="linkType"
            value={formData.linkType}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            {linkTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <input
            name="button"
            placeholder="Button Name"
            value={formData.button}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <select
            name="bannerType"
            value={formData.bannerType}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            {bannerTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <div className="flex items-center justify-between">
            <span className="font-semibold">Is Active?</span>
            <Switch
              checked={formData.isActive}
              onChange={(val) =>
                setFormData((prev) => ({ ...prev, isActive: val }))
              }
              className={`${
                formData.isActive ? "bg-green-500" : "bg-gray-300"
              } relative inline-flex h-6 w-11 items-center rounded-full`}
            >
              <span
                className={`${
                  formData.isActive ? "translate-x-6" : "translate-x-1"
                } inline-block h-4 w-4 bg-white rounded-full transform transition`}
              />
            </Switch>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={loadingAction === "submit"}
          >
            {loadingAction === "submit" ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Saving...
              </>
            ) : isEditing ? (
              "Update Banner"
            ) : (
              "Add Banner"
            )}
          </button>
        </form>
      </div>

      {banners.length > 0 && (
        <div className="max-w-6xl mx-auto mt-10 bg-white p-6 shadow rounded-xl">
          <h2 className="text-xl font-bold mb-4">Banners Preview</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border text-sm text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Side Image</th>
                  <th className="p-2 border">Background Image</th>
                  <th className="p-2 border">Title</th>
                  <th className="p-2 border">Type</th>
                  <th className="p-2 border">Active</th>
                  <th className="p-2 border">Button</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {banners.map((bn, idx) => (
                  <tr key={bn._id || idx}>
                    <td className="p-2 border">
                      {bn.coverImageURL ? (
                        <img
                          src={bn.coverImageURL}
                          className="h-14 w-28 object-cover rounded"
                          alt=""
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="p-2 border">
                      {bn.backgroundImageURL ? (
                        <img
                          src={bn.backgroundImageURL}
                          className="h-14 w-28 object-cover rounded"
                          alt=""
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="p-2 border">{bn.title}</td>
                    <td className="p-2 border">{bn.bannerType}</td>
                    <td className="p-2 border">{bn.isActive ? "Yes" : "No"}</td>
                    <td className="p-2 border">{bn.button}</td>
                    <td className="p-2 border flex gap-2">
                      <button
                        onClick={() => handleEdit(idx)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white p-1 px-2 rounded"
                        disabled={loadingAction !== null}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(idx)}
                        className="bg-red-500 hover:bg-red-600 text-white p-1 px-2 rounded flex items-center gap-1"
                        disabled={loadingAction === `delete-${idx}`}
                      >
                        {loadingAction === `delete-${idx}` ? (
                          <Loader2 className="animate-spin" size={16} />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AddBanner;

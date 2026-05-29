import { useState, useEffect, useContext } from "react";
import Layout from "../../components/Layout";
import toast from "react-hot-toast";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaClock,
  FaMapMarkerAlt,
  FaUserCog,
} from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const Settings = () => {
  const [settings, setSettings] = useState({
    siteTitle: "Handicraft Bazaar",
    supportEmail: "",
    contactPhone: "",
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    openingTime: "10:00 AM",
    closingTime: "7:00 PM",
    address: "",
    footerText: "",
  });
  const [customerCareItems, setCustomerCareItems] = useState([]);
  const [newCareItem, setNewCareItem] = useState("");
  const { admintoken } = useContext(AuthContext);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_SETTINGS, {
          headers: { Authorization: `Bearer ${admintoken}` },
        });
        const data = await res.json();
        if (res.ok) {
          setSettings((prev) => ({
            ...prev,
            ...data,
            openingTime: data.openingTime || "10:00 AM",
            closingTime: data.closingTime || "7:00 PM",
          }));
          setCustomerCareItems(data.customerCareItems || []);
        } else {
          toast.error(data.message || "Failed to load settings");
        }
      } catch {
        toast.error("Error fetching settings");
      }
    };
    fetchSettings();
  }, [admintoken]);

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const addCustomerCareItem = () => {
    if (newCareItem.trim() && customerCareItems.length < 5) {
      setCustomerCareItems([...customerCareItems, newCareItem.trim()]);
      setNewCareItem("");
    } else {
      toast.error("Maximum 5 items allowed.");
    }
  };

  const removeCareItem = (index) => {
    const updated = [...customerCareItems];
    updated.splice(index, 1);
    setCustomerCareItems(updated);
  };

  const handleSave = async () => {
    if (!settings.supportEmail.trim()) {
      toast.error("Support Email is required.");
      return;
    }
    if (!settings.contactPhone.trim()) {
      toast.error("Contact Phone is required.");
      return;
    }
    if (!settings.address.trim()) {
      toast.error("Address is required.");
      return;
    }

    try {
      const res = await fetch(auth.ADMIN_SAVE_SETTINGS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ ...settings, customerCareItems }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("✅ Settings saved!");
        setSettings(data); // update UI with saved data
        setCustomerCareItems(data.customerCareItems || []);
      } else {
        toast.error(data.message || "Failed to save settings");
      }
    } catch {
      toast.error("Error saving settings");
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12 bg-white rounded-lg shadow-md">
        <h1 className="text-4xl font-bold text-[#0f2c5c]">⚙️ Website Settings</h1>

        {/* Basic Info */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">📝 Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {["siteTitle", "supportEmail", "contactPhone"].map((name) => (
              <div key={name}>
                <label htmlFor={name} className="block text-sm font-medium mb-1">
                  {name === "siteTitle"
                    ? "Site Title"
                    : name === "supportEmail"
                    ? "Support Email"
                    : "Contact Number"}
                </label>
                <input
                  id={name}
                  name={name}
                  type={name === "supportEmail" ? "email" : "text"}
                  value={settings[name] || ""}
                  onChange={handleChange}
                  className="border px-4 py-2 rounded w-full"
                  placeholder={`Enter ${
                    name === "siteTitle"
                      ? "site title"
                      : name === "supportEmail"
                      ? "support email"
                      : "contact number"
                  }`}
                  required
                />
              </div>
            ))}
          </div>
        </section>

        {/* Social Media Links */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">🌐 Social Media Links</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { key: "facebook", icon: <FaFacebookF className="text-blue-600" /> },
              { key: "instagram", icon: <FaInstagram className="text-pink-500" /> },
              { key: "twitter", icon: <FaTwitter className="text-sky-500" /> },
              { key: "linkedin", icon: <FaLinkedinIn className="text-blue-800" /> },
            ].map(({ key, icon }) => (
              <div key={key}>
                <label className="block text-sm font-medium mb-1 flex items-center gap-2">
                  {icon} {key.charAt(0).toUpperCase() + key.slice(1)}
                </label>
                <input
                  name={key}
                  value={settings[key] || ""}
                  onChange={handleChange}
                  className="border px-4 py-2 rounded w-full"
                  placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)} URL`}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Company Info */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">🏢 Company Details</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {["openingTime", "closingTime"].map((name) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-1 flex items-center gap-2">
                  <FaClock /> {name === "openingTime" ? "Opening Time" : "Closing Time"}
                </label>
                <input
                  name={name}
                  value={settings[name] || ""}
                  onChange={handleChange}
                  className="border px-4 py-2 rounded w-full"
                  placeholder={name === "openingTime" ? "10:00 AM" : "7:00 PM"}
                />
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 flex items-center gap-2">
              <FaMapMarkerAlt className="text-red-500" /> Company Address
            </label>
            <textarea
              name="address"
              value={settings.address || ""}
              onChange={handleChange}
              rows={3}
              className="border px-4 py-2 rounded w-full"
              placeholder="Full address"
              required
            />
          </div>
        </section>

        {/* Customer Care */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FaUserCog /> Customer Care Topics (Max 5)
          </h2>
          <ul className="space-y-2">
            {customerCareItems.map((item, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded"
              >
                <span>{item}</span>
                <button
                  onClick={() => removeCareItem(idx)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          {customerCareItems.length < 5 && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newCareItem}
                onChange={(e) => setNewCareItem(e.target.value)}
                className="border px-4 py-2 rounded w-full"
                placeholder="Add new topic"
              />
              <button
                onClick={addCustomerCareItem}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add
              </button>
            </div>
          )}
        </section>

        {/* Footer Text */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">📄 Footer Text</h2>
          <textarea
            name="footerText"
            value={settings.footerText || ""}
            onChange={handleChange}
            rows={3}
            className="border px-4 py-2 rounded w-full"
            placeholder="Footer text"
          />
        </section>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
          >
            Save Settings
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;

import React, { useContext, useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { AuthContext } from "../../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import { auth } from "../../data/allapi";

const PromoForm = () => {
  const { admintoken } = useContext(AuthContext);

  // Form fields
  const [title, setTitle] = useState("");
  const [image, setImage] = useState(null);
  const [buttonLabel, setButtonLabel] = useState("");
  const [description, setDescription] = useState("");
  const [buttonLink, setButtonLink] = useState("");
  const [endDate, setEndDate] = useState("");
  const [editId, setEditId] = useState(null);

  // Live promos
  const [promos, setPromos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch all promos
  const getPromos = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(auth.ADMIN_GET_ALL_PROMO, {
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const json = await res.json();
      if (json.success) {
        setPromos(json.promos);
      } else {
        toast.error(json.message || "Failed to fetch promos");
      }
    } catch (err) {
      toast.error("Unable to fetch promos");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPromos();
  }, [admintoken]);

  // Create or update promo
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !image || !buttonLabel) {
      toast.error("Title, Image, and Button Text are required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("image", image);
      formData.append("button", buttonLabel);
      if (description) formData.append("description", description);
      if (buttonLink) formData.append("link", buttonLink);
      if (endDate) formData.append("endDate", endDate);

      let url = auth.ADMIN_PROMO_CREATION;
      let method = "POST";

      if (editId) {
        url = auth.ADMIN_UPDATE_PROMO;
        method = "PUT";
        formData.append("id", editId);
      }

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${admintoken}` },
        body: formData,
      });

      const json = await res.json();

      if (json.success) {
        toast.success(editId ? "Promo updated!" : "Promo created!");
        resetForm();
        getPromos(); // Re-render after submit
      } else {
        toast.error(json.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  // Reset form
  const resetForm = () => {
    setTitle("");
    setImage(null);
    setButtonLabel("");
    setDescription("");
    setButtonLink("");
    setEndDate("");
    setEditId(null);
  };

  // Populate form for edit
  const handleEdit = (promo) => {
    setTitle(promo.title);
    setImage(null); // reset file input
    setButtonLabel(promo.button);
    setDescription(promo.description || "");
    setButtonLink(promo.link || "");
    setEndDate(promo.endDate ? promo.endDate.slice(0, 10) : "");
    setEditId(promo._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete promo
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this promo?")) return;

    try {
      const res = await fetch(auth.ADMIN_DELETE_PROMO, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ id }),
      });

      const json = await res.json();

      if (json.success) {
        toast.success("Promo deleted successfully");
        getPromos(); // Re-fetch promos after delete
      } else {
        toast.error(json.message || "Failed to delete promo");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error during deletion");
    }
  };

  return (
    <Layout>
      <Toaster position="top-right" />
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6 text-black mb-8">
        <h2 className="text-2xl font-bold mb-4">{editId ? "Edit Promo Section" : "Add Promo Section"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label>Promo Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="mt-1 w-full border border-gray-300 p-2 rounded bg-gray-50"
            />
          </div>

          {/* Image */}
          <div>
            <label>Promo Image *</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required={!editId} // only required if creating
              className="mt-1 w-full"
            />
          </div>

          {/* Button Text */}
          <div>
            <label>Button Text *</label>
            <input
              type="text"
              value={buttonLabel}
              onChange={(e) => setButtonLabel(e.target.value)}
              required
              className="mt-1 w-full border border-gray-300 p-2 rounded bg-gray-50"
            />
          </div>

          {/* Description */}
          <div>
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full border border-gray-300 p-2 rounded bg-gray-50"
            />
          </div>

          {/* Button Link */}
          <div>
            <label>Button Link (URL)</label>
            <input
              type="url"
              value={buttonLink}
              onChange={(e) => setButtonLink(e.target.value)}
              className="mt-1 w-full border border-gray-300 p-2 rounded bg-gray-50"
            />
          </div>

          {/* End Date */}
          <div>
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 w-full border border-gray-300 p-2 rounded bg-gray-50"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md font-semibold"
          >
            {editId ? "Update Promo Section" : "Save Promo Section"}
          </button>
        </form>
      </div>

      {/* Live Promo Preview */}
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Live Promo Preview</h2>

        {isLoading ? (
          <p>Loading promos...</p>
        ) : promos.length === 0 ? (
          <p>No promos found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {promos.map((promo) => (
              <div key={promo._id} className="border rounded-lg shadow overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{promo.title}</h3>
                  <p className="text-sm text-gray-700 mb-2">{promo.description}</p>
                  {promo.link && (
                    <a
                      href={promo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mb-2"
                    >
                      <button className="bg-blue-600 text-white px-4 py-1 rounded">
                        {promo.button || "Visit"}
                      </button>
                    </a>
                  )}
                  <div className="flex justify-between mt-2 text-sm">
                    <button
                      onClick={() => handleEdit(promo)}
                      className="text-indigo-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(promo._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PromoForm;

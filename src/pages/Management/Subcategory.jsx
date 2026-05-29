import { useContext, useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { Edit, Trash2, X } from "lucide-react";
import { auth } from "../../data/allapi";
import { useCategories } from "../../context/CategoryContext";
import { useSubcategories } from "../../context/SubcategoryContext";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

const ToggleSwitch = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
      checked ? "bg-green-500" : "bg-gray-300"
    }`}
  >
    <div
      className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform ${
        checked ? "translate-x-6" : ""
      }`}
    />
  </button>
);

const Subcategory = () => {
  const { admintoken } = useContext(AuthContext);
  const { categories, setCategories } = useCategories();
  const { subcategories, setSubcategories } = useSubcategories();

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [editData, setEditData] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch(auth.ADMIN_GET_ALL_CATEGORY);
      const data = await res.json();
      if (res.ok && data.success) {
        setCategories(
          data.categories.map((c) => ({
            _id: c._id,
            name: c.name,
            published: c.published,
          }))
        );
        setSubcategories(
          data.categories.flatMap((c) =>
            (c.subCategories || []).map((s) => ({
              ...s,
              categoryName: c.name,
              categoryId: c._id,
            }))
          )
        );
      } else {
        toast.error(data.message || "Failed to fetch categories");
      }
    } catch {
      toast.error("Server error while fetching categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim() || !categoryId)
      return toast.error("Please fill all fields.");

    try {
      const res = await fetch(auth.ADMIN_CREATE_SUBCATEGORY, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ name: name.trim(), categoryId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Subcategory created");
        fetchCategories();
        setName("");
        setCategoryId("");
      } else {
        toast.error(data.message || "Failed to create");
      }
    } catch {
      toast.error("Server error");
    }
  };

  // UPDATE NAME handler (PUT /admin/subcategory/:id/update-name)
  const handleUpdate = async () => {
    if (!editData.name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }

    try {
      const res = await fetch(`${auth.ADMIN_UPDATE_SUBCATEGORY}/${editData._id}/update-name`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ name: editData.name }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Updated successfully");
        setShowModal(false);
        setEditData(null);
        fetchCategories();
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (error) {
      toast.error("Server error");
    }
  };

  // DELETE handler (same as before)
  const handleDelete = (id) => {
    toast.custom(
      (t) => (
        <div className="bg-white px-6 py-4 shadow-lg rounded-lg w-[300px] text-center">
          <p className="text-sm font-semibold mb-4">Are you sure you want to delete?</p>
          <div className="flex justify-center gap-4">
            <button
              onClick={async () => {
                try {
                  const res = await fetch(`${auth.ADMIN_DELETE_SUBCATEGORY}/${id}`, {
                    method: "DELETE",
                    headers: { Authorization: `Bearer ${admintoken}` },
                  });
                  const data = await res.json();
                  if (res.ok && data.success) {
                    toast.dismiss(t.id);
                    toast.success("Deleted successfully");
                    fetchCategories();
                  } else {
                    toast.error(data.message || "Delete failed");
                  }
                } catch {
                  toast.error("Server error");
                }
              }}
              className="bg-red-600 text-white px-4 py-1 rounded"
            >
              Yes
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="border border-gray-400 px-4 py-1 rounded"
            >
              No
            </button>
          </div>
        </div>
      ),
      { position: "top-center" }
    );
  };

  // TOGGLE published status handler (PUT /admin/subcategory/:id/toggle-published)
  const togglePublished = async (id) => {
    try {
      const res = await fetch(`${auth.ADMIN_SUBCATEGORY_TOGGLE}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success(`Subcategory ${data.subCategory.published ? "published" : "unpublished"} successfully`);
        fetchCategories();
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch {
      toast.error("Server error");
    }
  };

  const getSubsForCat = (catId) =>
    subcategories.filter((s) => s.categoryId === catId);

  return (
    <Layout>
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold text-blue-700 mb-6">Manage Subcategories</h2>

        <form onSubmit={handleAdd} className="grid md:grid-cols-3 gap-4 mb-6">
          <input
            placeholder="Subcategory Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
          <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2">
            Add Subcategory
          </button>
        </form>

        {categories.map((cat) => (
          <div key={cat._id} className="mb-8">
            <h3 className="bg-gray-100 p-3 font-medium text-lg border border-b-0 rounded-t">
              {cat.name}
            </h3>
            <table className="w-full text-sm table-fixed border border-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border px-4 py-2">ID</th>
                  <th className="border px-4 py-2">Name</th>
                  <th className="border px-4 py-2 text-center">Published</th>
                  <th className="border px-4 py-2 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {getSubsForCat(cat._id).map((s) => (
                  <tr key={s._id} className="border-t hover:bg-gray-50">
                    <td className="border px-4 py-2 text-center">{s._id}</td>
                    <td className="border px-4 py-2 text-center">{s.name}</td>
                    <td className="border px-4 py-2 text-center">
                      <ToggleSwitch
                        checked={!!s.published}
                        onChange={() => togglePublished(s._id)}
                      />
                    </td>
                    <td className="border px-4 py-2 text-center space-x-2">
                      <button
                        onClick={() => {
                          setEditData(s);
                          setShowModal(true);
                        }}
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(s._id)} title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {getSubsForCat(cat._id).length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-3 text-center text-gray-500 italic">
                      No subcategories in this category
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ))}

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4 z-50">
            <div className="bg-white rounded shadow max-w-md w-full p-6 relative">
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-900"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
              <h3 className="text-xl font-semibold mb-5 text-blue-700">Edit Subcategory</h3>
              <input
                value={editData?.name || ""}
                onChange={(e) =>
                  setEditData({ ...editData, name: e.target.value })
                }
                className="border p-2 rounded w-full mb-4"
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Subcategory;

import Layout from "../../components/Layout";
import { useState, useEffect, useContext } from "react";
import { useCategories } from "../../context/CategoryContext";
import {
  Eye,
  Edit,
  Trash2,
  X,
  DownloadCloud,
  UploadCloud,
} from "lucide-react";
import Papa from "papaparse";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { auth } from "../../data/allapi";
import { AuthContext } from "../../context/AuthContext";


const Category = () => {
  const { categories, setCategories } = useCategories();
  const [name, setName] = useState("");
  const [editData, setEditData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const {admintoken}=useContext(AuthContext)

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_ALL_CATEGORY);
        const data = await res.json();
        if (data.success) {
          setCategories(
            data.categories.map((cat) => ({
              _id: cat._id,
              name: cat.name,
              published: cat.published,
            }))
          );
        } else {
          console.error("Failed to fetch categories:", data.message);
        }
      } catch (error) {
        console.error("API error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [setCategories]);

const handleAdd = async (e) => {
  e.preventDefault();
  const trimmed = name.trim();
  if (!trimmed) return alert("Enter a category name");

  try {
    const res = await fetch(auth.ADMIN_CREATE_CATEGORY, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admintoken}`,
      },
      body: JSON.stringify({
        name: trimmed,
        published: true,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setCategories((prev) => [
        { _id: data.category._id, name: data.category.name, published: data.category.published },
        ...prev,
      ]);
      setName("");
      alert("Category created successfully.");
    } else {
      alert(data.message || "Failed to create category.");
    }
  } catch (error) {
    console.error("Create error:", error);
    alert("Error creating category.");
  }
};


const handleDelete = async (id) => {
  const toDelete = categories.find((c) => c._id === id);
  if (!toDelete) return;

  const confirmed = window.confirm(`Are you sure you want to delete "${toDelete.name}"?`);
  if (!confirmed) return;

  try {
    const res = await fetch(`${auth.ADMIN_CATEGORY_DELETE}/${id}`, {
      method: "DELETE",
      headers:{
        Authorization:`Bearer ${admintoken}`
      }
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setCategories(categories.filter((c) => c._id !== id));
      alert("Category deleted successfully.");
    } else {
      console.error("Delete failed:", data.message);
      alert("Failed to delete category.");
    }
  } catch (error) {
    console.error("Delete error:", error);
    alert("An error occurred while deleting.");
  }
};


 const togglePublished = async (id) => {
  try {
    const res = await fetch(`${auth.ADMIN_CATEGORY_PUBLISHED_TOGGLE}/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${admintoken}`,
      },
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat._id === id ? { ...cat, published: data.category.published } : cat
        )
      );
    } else {
      console.error("Toggle failed:", data.message);
      alert("Failed to toggle published status.");
    }
  } catch (error) {
    console.error("Toggle error:", error);
    alert("An error occurred while toggling.");
  }
};


  const openEditModal = (category) => {
    setEditData({ ...category });
    setShowModal(true);
  };

const handleEditSave = async () => {
  if (!editData.name.trim()) {
    return alert("Category name is required.");
  }

  try {
    const res = await fetch(`${auth.ADMIN_UPDATE_CATEGORY}/${editData._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admintoken}`,
      },
      body: JSON.stringify({
        name: editData.name,
        published: editData.published,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat._id === editData._id
            ? { ...cat, name: data.category.name, published: data.category.published }
            : cat
        )
      );
      alert("Category updated.");
      setShowModal(false);
      setEditData(null);
    } else {
      alert(data.message || "Update failed.");
    }
  } catch (error) {
    console.error("Update error:", error);
    alert("Error updating category.");
  }
};


  const handleView = (cat) => {
    alert(
      `Category:\n- Name: ${cat.name}\n- ID: ${cat._id || "N/A"}\n- Published: ${
        cat.published ? "Yes" : "No"
      }`
    );
  };

  const handleExportCSV = () => {
    const csvData = categories.map((cat) => ({
      ID: cat._id || "N/A",
      Name: cat.name,
      Published: cat.published ? "Yes" : "No",
    }));
    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "categories.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Categories", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [["ID", "Name", "Published"]],
      body: categories.map((cat) => [
        cat._id || "N/A",
        cat.name,
        cat.published ? "Yes" : "No",
      ]),
    });
    doc.save("categories.pdf");
  };

  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const imported = results.data.map((row) => ({
          _id: Date.now().toString() + Math.random(),
          name: row.Name,
          published: row.Published === "Yes",
        }));
        setCategories([...categories, ...imported]);
      },
    });
  };

  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-blue-700">
            Category Management
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handleExportCSV}
              className="bg-red-600 text-black flex items-center gap-1 border border-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded"
            >
              <DownloadCloud size={16} /> CSV
            </button>
            <button
              onClick={handleExportPDF}
              className="bg-green-600 text-black flex items-center gap-1 border border-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded"
            >
              <DownloadCloud size={16} /> PDF
            </button>
            <label className="bg-orange-600 text-black flex items-center gap-1 border border-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded cursor-pointer">
              <UploadCloud size={16} /> Import
              <input
                type="file"
                accept=".csv"
                onChange={handleImportCSV}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <form
          onSubmit={handleAdd}
          className="flex flex-col md:flex-row gap-4 mb-6"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded w-full"
            placeholder="Enter Category Name"
          />
          <button
            type="submit"
            className="bg-blue-600 w-60 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Add Category
          </button>
        </form>

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading categories...</div>
        ) : (
          <div className="overflow-x-auto bg-white shadow border rounded-lg">
            <table className="w-full table-auto text-sm">
              <thead className="bg-gray-100 text-gray-700 text-left">
                <tr>
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2 text-center">Published</th>
                  <th className="px-4 py-2 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr
                    key={cat._id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-2">{cat._id}</td>
                    <td className="px-4 py-2 font-medium">{cat.name}</td>
                    <td className="px-4 py-2 text-center">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={cat.published}
                          onChange={() => togglePublished(cat._id)}
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-600 after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
                      </label>
                    </td>
                    <td className="px-4 py-2 text-center space-x-2">
                      <button
                        onClick={() => handleView(cat)}
                        className="text-blue-500 hover:text-blue-700"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => openEditModal(cat)}
                        className="text-yellow-500 hover:text-yellow-700"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      {showModal && editData && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded shadow-lg w-full max-w-md relative">
      <button
        className="absolute top-2 right-2 text-gray-500 hover:text-black"
        onClick={() => setShowModal(false)}
      >
        <X size={20} />
      </button>
      <h3 className="text-xl font-semibold mb-4 text-blue-700">
        Edit Category
      </h3>
      <div className="space-y-4">
        {/* Input for Name */}
        <input
          type="text"
          value={editData.name}
          onChange={(e) =>
            setEditData({ ...editData, name: e.target.value })
          }
          className="border p-2 rounded w-full"
          placeholder="Category Name"
        />

        {/* Toggle for Published */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">Published:</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={editData.published}
              onChange={(e) =>
                setEditData({ ...editData, published: e.target.checked })
              }
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-600 after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
          </label>
        </div>

        {/* Modal Buttons */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            onClick={() => setShowModal(false)}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleEditSave}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      </div>
    </Layout>
  );
};

export default Category;

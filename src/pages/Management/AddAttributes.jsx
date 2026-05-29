import React, { useState, useEffect, useContext } from "react";
import { Trash2, Edit, Check, X, Plus } from "lucide-react";
import Layout from "../../components/Layout";
import { useAttributes } from "../../context/AttributeContext";
import Papa from "papaparse";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const AttributeManager = () => {
  const { attributes, setAttributes } = useAttributes();
  const { admintoken } = useContext(AuthContext);

  const [showForm, setShowForm] = useState(false);
  const [attributeName, setAttributeName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [optionType, setOptionType] = useState("Dropdown");
  const [variantInput, setVariantInput] = useState("");
  const [variants, setVariants] = useState([]);
  const [editingAttrId, setEditingAttrId] = useState(null);
  const [editingVariantIdx, setEditingVariantIdx] = useState(null);
  const [variantEditInput, setVariantEditInput] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAttributes() {
      try {
        const res = await fetch(auth.ADMIN_GET_ALL_ATTRIBUTE_GROUP, {
          headers: {
            Authorization: `Bearer ${admintoken}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch attributes");
        const data = await res.json();

        const mapped = data.data.map((item) => ({
          id: item._id,
          name: item.name,
          displayName: item.displayName,
          option: item.displayType.charAt(0).toUpperCase() + item.displayType.slice(1),
          published: item.published ?? true,
          variants: item.values || [],
        }));

        setAttributes(mapped);
        setLoading(false);
      } catch (error) {
        alert("Error loading attributes: " + error.message);
        setLoading(false);
      }
    }

    fetchAttributes();
  }, [admintoken, setAttributes]);

  const handleAddVariant = (e) => {
    e.preventDefault();
    const newVariants = variantInput
      .split(",")
      .map((v) => v.trim())
      .filter((v) => v && !variants.includes(v));

    if (newVariants.length > 0) {
      setVariants((prev) => [...prev, ...newVariants]);
      setVariantInput("");
    }
  };

  const handleEditVariant = (idx) => {
    setEditingVariantIdx(idx);
    setVariantEditInput(variants[idx]);
  };

  const handleSaveVariantEdit = () => {
    if (variantEditInput.trim()) {
      const updated = [...variants];
      updated[editingVariantIdx] = variantEditInput.trim();
      setVariants(updated);
      setEditingVariantIdx(null);
      setVariantEditInput("");
    }
  };

  const handleDeleteVariant = (idx) => {
    if (window.confirm("Delete this variant?")) {
      setVariants(variants.filter((_, i) => i !== idx));
    }
  };

  // API call to create or update attribute group
  const handleAddAttribute = async () => {
    const pendingVariants = variantInput
      .split(",")
      .map((v) => v.trim())
      .filter((v) => v && !variants.includes(v));

    const allVariants = [...new Set([...variants, ...pendingVariants])];

    if (!attributeName.trim() || !displayName.trim() || allVariants.length === 0) {
      alert("Please fill all fields and add at least one variant");
      return;
    }

    const body = {
      name: attributeName.trim(),
      displayName: displayName.trim(),
      displayType: optionType.toLowerCase(),
      values: allVariants,
    };

    try {
      let res;
      if (editingAttrId) {
        // PUT request for editing attribute
        res = await fetch(`${auth.ADMIN_UPDATE_ATTRIBUTE_GROUP}/${editingAttrId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admintoken}`,
          },
          body: JSON.stringify(body),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Failed to update attribute");
        }

        const data = await res.json();

        // Update locally after successful PUT
        const updatedAttr = {
          id: data.data._id,
          name: data.data.name,
          displayName: data.data.displayName,
          option: data.data.displayType.charAt(0).toUpperCase() + data.data.displayType.slice(1),
          variants: data.data.values || [],
          published: data.data.published ?? true,
        };

        setAttributes(attributes.map((a) => (a.id === editingAttrId ? updatedAttr : a)));
      } else {
        // POST request for creating attribute
        res = await fetch(auth.ADMIN_CREATE_ATTRIBUTE_GROUP, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admintoken}`,
          },
          body: JSON.stringify(body),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Failed to create attribute");
        }

        const data = await res.json();

        setAttributes((prev) => [
          ...prev,
          {
            id: data.data._id,
            name: data.data.name,
            displayName: data.data.displayName,
            option: data.data.displayType.charAt(0).toUpperCase() + data.data.displayType.slice(1),
            published: data.data.published ?? true,
            variants: data.data.values || [],
          },
        ]);
      }

      resetForm();
      setShowForm(false);
    } catch (error) {
      alert("Error saving attribute: " + error.message);
    }
  };

  const resetForm = () => {
    setAttributeName("");
    setDisplayName("");
    setOptionType("Dropdown");
    setVariants([]);
    setVariantInput("");
    setEditingAttrId(null);
    setEditingVariantIdx(null);
    setVariantEditInput("");
  };

  const handleEditAttribute = (attr) => {
    setEditingAttrId(attr.id);
    setAttributeName(attr.name);
    setDisplayName(attr.displayName);
    setOptionType(attr.option || "Dropdown");
    setVariants(attr.variants);
    setVariantInput("");
    setShowForm(true);
  };

  const handleDeleteAttribute = async (id) => {
    if (window.confirm("Delete this attribute?")) {
      try {
        const res = await fetch(`${auth.ADMIN_DELETE_ATTRIBUTE_GROUP}/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${admintoken}`,
          },
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Failed to delete attribute");
        }

        // On success remove from state
        setAttributes(attributes.filter((a) => a.id !== id));
        alert("Attribute deleted successfully");
      } catch (error) {
        alert("Error deleting attribute: " + error.message);
      }
    }
  };

const handleTogglePublish = async (id) => {
  try {
    const res = await fetch(`${auth.ADMIN_TOGGLE_PUBLISH}/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${admintoken}`,
      },
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to toggle publish status");
    }

    const data = await res.json();

    setAttributes((prev) =>
      prev.map((attr) =>
        attr.id === id
          ? { ...attr, published: data.data.published }
          : attr
      )
    );
  } catch (error) {
    alert("Error toggling publish status: " + error.message);
  }
};


  const handleExportCSV = () => {
    const csvData = attributes.map((attr) => ({
      ID: attr.id,
      "Attribute Name": attr.name,
      "Display Name": attr.displayName,
      Option: attr.option,
      Published: attr.published ? "Yes" : "No",
      Variants: attr.variants.join(", "),
    }));
    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "attributes_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Attribute List", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [["ID", "Attribute Name", "Display Name", "Option", "Published", "Variants"]],
      body: attributes.map((attr) => [
        attr.id,
        attr.name,
        attr.displayName,
        attr.option,
        attr.published ? "Yes" : "No",
        attr.variants.join(", "),
      ]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [15, 44, 92], textColor: 255 },
      alternateRowStyles: { fillColor: [245, 245, 245] },
      margin: { left: 10, right: 10 },
    });
    doc.save("attributes_export.pdf");
  };

  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const imported = results.data
          .map((row) => ({
            id: row["ID"] || Math.random().toString(36).substring(2, 6).toUpperCase(),
            name: row["Attribute Name"] || "",
            displayName: row["Display Name"] || "",
            option: row["Option"] || "Dropdown",
            published: row["Published"] === "Yes",
            variants: (row["Variants"] || "")
              .split(",")
              .map((v) => v.trim())
              .filter(Boolean),
          }))
          .filter((attr) => attr.name && attr.displayName && attr.variants.length);
        setAttributes((prev) => [...prev, ...imported]);
      },
    });
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Attributes</h2>
          <button
            className="bg-emerald-600 text-white px-4 py-2 rounded flex items-center gap-2"
            onClick={() => setShowForm(true)}
          >
            <Plus size={16} /> Add Attribute
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={handleExportCSV}
            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Export CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            Export PDF
          </button>
          <label className="btn-outline cursor-pointer bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
            Import CSV
            <input
              type="file"
              accept=".csv"
              onChange={handleImportCSV}
              className="hidden"
            />
          </label>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-xl shadow mb-6 max-w-2xl"
            >
              <h3 className="text-xl font-semibold mb-4">
                {editingAttrId ? "Edit Attribute" : "Add Attribute"}
              </h3>

              <input
                type="text"
                placeholder="Attribute Name"
                value={attributeName}
                onChange={(e) => setAttributeName(e.target.value)}
                className="w-full border p-2 rounded mb-3"
              />

              <input
                type="text"
                placeholder="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full border p-2 rounded mb-3"
              />

              <select
                value={optionType}
                onChange={(e) => setOptionType(e.target.value)}
                className="w-full border p-2 rounded mb-3"
              >
                <option value="Dropdown">Dropdown</option>
                <option value="Radio">Radio</option>
                <option value="Checkbox">Checkbox</option>
              </select>

              <form onSubmit={handleAddVariant}>
                <input
                  type="text"
                  placeholder="Add variants (comma-separated)"
                  value={variantInput}
                  onChange={(e) => setVariantInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddVariant(e);
                    }
                  }}
                  className="w-full border p-2 rounded mb-3"
                />
              </form>

              {variants.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {variants.map((v, i) => (
                    <span
                      key={i}
                      className="flex items-center bg-gray-200 px-3 py-1 rounded-full text-sm"
                    >
                      {editingVariantIdx === i ? (
                        <>
                          <input
                            type="text"
                            value={variantEditInput}
                            onChange={(e) => setVariantEditInput(e.target.value)}
                            className="border rounded px-1 text-sm mr-2"
                          />
                          <button
                            onClick={handleSaveVariantEdit}
                            className="text-green-600 hover:text-green-800"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => setEditingVariantIdx(null)}
                            className="text-red-600 hover:text-red-800 ml-1"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <span>{v}</span>
                          <button
                            onClick={() => handleEditVariant(i)}
                            className="ml-2 text-blue-600 hover:text-blue-800"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteVariant(i)}
                            className="ml-1 text-red-600 hover:text-red-800"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddAttribute}
                  className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
                >
                  {editingAttrId ? "Save" : "Add"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading ? (
          <p>Loading attributes...</p>
        ) : (
          <div className="overflow-x-auto max-w-full">
            <table className="w-full text-left border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2">ID</th>
                  <th className="border border-gray-300 px-3 py-2">Attribute Name</th>
                  <th className="border border-gray-300 px-3 py-2">Display Name</th>
                  <th className="border border-gray-300 px-3 py-2">Option</th>
                  <th className="border border-gray-300 px-3 py-2">Published</th>
                  <th className="border border-gray-300 px-3 py-2">Variants</th>
                  <th className="border border-gray-300 px-3 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {attributes.map((attr) => (
                  <tr key={attr.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-3 py-2">{attr.id}</td>
                    <td className="border border-gray-300 px-3 py-2">{attr.name}</td>
                    <td className="border border-gray-300 px-3 py-2">{attr.displayName}</td>
                    <td className="border border-gray-300 px-3 py-2">{attr.option}</td>
                    <td className="border border-gray-300 px-3 py-2 text-center">
                     <button
  onClick={() => handleTogglePublish(attr.id)}
  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
    attr.published ? "bg-green-500" : "bg-gray-300"
  }`}
>
  <span
    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
      attr.published ? "translate-x-6" : "translate-x-1"
    }`}
  />
</button>

                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                      {attr.variants.join(", ")}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 flex gap-2">
                      <button
                        onClick={() => handleEditAttribute(attr)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteAttribute(attr.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AttributeManager;

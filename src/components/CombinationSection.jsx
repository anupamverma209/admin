import React, { useState, useEffect, useContext } from "react";
import { Trash2, ImagePlus, ChevronDown } from "lucide-react";
import { auth } from "../data/allapi";
import { AuthContext } from "../context/AuthContext";
import { useParams } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const CombinationSection = ({ onVariantsChange }) => {
  const { admintoken } = useContext(AuthContext);
  const { productid } = useParams();

  const [attributeOptions, setAttributeOptions] = useState({});
  const [selectedAttributes, setSelectedAttributes] = useState([]);
  const [attributeValues, setAttributeValues] = useState({});
  const [variants, setVariants] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);

  // ✅ SAFEGUARD AGAINST undefined
  const generateLabel = (attrs) => {
    if (!Array.isArray(attrs)) return "";
    return attrs.map((a) => `${a.groupName}: ${a.value}`).join(", ");
  };

  useEffect(() => {
    fetch(auth.ADMIN_GET_ALL_ATTRIBUTE_GROUP, {
      headers: { Authorization: `Bearer ${admintoken}` },
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          const opts = {};
          json.data
            .filter((g) => g.published && g.isVariant)
            .forEach((g) => {
              opts[g.displayName || g.name] = g.values;
            });
          setAttributeOptions(opts);
        }
      });
  }, [admintoken]);

  useEffect(() => {
    fetch(`${auth.ADMIN_GETSINGLE_PRODUCT}/${productid}`, {
      headers: { Authorization: `Bearer ${admintoken}` },
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data.variants) {
          const loaded = json.data.variants.map((v, i) => ({
            ...v,
            id: v._id || `variant-temp-${i}`,
            imageFile: null,
            imageUrl: v.images?.[0]?.url || "",
            combinationLabel: generateLabel(v.attributes ?? []), // ✅ fallback
            modified: false,
          }));
          setVariants(loaded);
        }
      });
  }, [admintoken, productid]);

  const cartesianProduct = (arrays) =>
    arrays.reduce((a, b) => a.flatMap((x) => b.map((y) => [...x, y])), [[]]);

  const generateVariants = () => {
    const groups = Object.keys(attributeValues);
    if (!groups.length) return alert("Select attribute groups.");
    if (Object.values(attributeValues).some((arr) => arr.length === 0)) {
      return alert("Select at least one value for each attribute group.");
    }

    const combos = cartesianProduct(Object.values(attributeValues));
    const newVariants = combos
      .map((combo, idx) => {
        const attrs = combo.map((val, i) => ({
          groupName: groups[i],
          value: val,
        }));
        const label = generateLabel(attrs);
        const exists = variants.find(
          (v) =>
            Array.isArray(v.attributes) &&
            v.attributes.length === attrs.length &&
            attrs.every((a) =>
              v.attributes.some(
                (x) => x.groupName === a.groupName && x.value === a.value
              )
            )
        );
        if (exists) return null;
        return {
          id: `new-${Date.now()}-${idx}`,
          _id: null,
          attributes: attrs,
          sku: "",
          price: "",
          discountedPrice: "",
          stock: "",
          imageFile: null,
          imageUrl: "",
          combinationLabel: label,
          modified: true,
        };
      })
      .filter(Boolean);

    setVariants((prev) => [...prev, ...newVariants]);
    setOpenDropdown(null);
  };

  const handleChange = (id, field, value) => {
    setVariants((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value, modified: true } : v))
    );
  };

  // New delete handler with toast confirmation and delete API call
  const deleteVariant = (id, index) => {
    toast((t) => (
      <div className="flex flex-col gap-2 p-2">
        <span>Are you sure you want to delete this variant?</span>
        <div className="flex gap-2 justify-end">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                const response = await fetch(
                  `${auth.ADMIN_DELETE_ATTRIBUTE_VARIANT_NEW}/${productid}/${index}`,
                  {
                    method: "DELETE",
                    headers: {
                      Authorization: `Bearer ${admintoken}`,
                    },
                  }
                );
                if (!response.ok) throw new Error("Failed to delete variant");
                setVariants((prev) => prev.filter((v) => v.id !== id));
                toast.success("Variant deleted successfully!");
              } catch (error) {
                toast.error(error.message || "Error deleting variant");
              }
            }}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 bg-gray-300 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    ));
  };

  const handleVariantImageSelect = (vId, file) => {
    const tempUrl = URL.createObjectURL(file);
    setVariants((prev) =>
      prev.map((v) =>
        v.id === vId ? { ...v, imageFile: file, imageUrl: tempUrl, modified: true } : v
      )
    );
  };

const handleSingleVariantUpdate = async (variant, index) => {
  const fd = new FormData();
  fd.append("price", variant.price);
  fd.append("discountedPrice", variant.discountedPrice);
  fd.append("stock", variant.stock);
  fd.append("sku", variant.sku);
  fd.append("attributes", JSON.stringify(variant.attributes));

  if (variant.imageFile) {
    fd.append("variantImage", variant.imageFile);
  }

  try {
    const isNew = !variant._id;
    const url = isNew
      ? `${auth.ADMIN_CREATE_ATTRIBUTE_VARIANT_NEW}/${productid}`
      : `${auth.ADMIN_UPDATE_ATTRIBUTE_VARIANT_NEW}/${productid}/variant/${index}`;
    const method = isNew ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${admintoken}`,
      },
      body: fd,
    });

    const json = await res.json();
    console.log("Response JSON:", json); // ✅ Debugging

    if (!res.ok || !json.success) {
      throw new Error(json.message || "Error updating/creating variant");
    }

    // 🔍 Safe access
    const updated = isNew ? json.data?.variant : json.data;
    if (!updated || !updated._id) {
      throw new Error("Invalid response from server. Variant _id missing.");
    }

    setVariants((prev) =>
      prev.map((v, i) =>
        i === index
          ? {
              ...updated,
              id: updated._id,
              _id: updated._id,
              imageFile: null,
              imageUrl: updated.images?.[0]?.url || "",
              combinationLabel: generateLabel(updated.attributes),
              modified: false,
            }
          : v
      )
    );

    onVariantsChange?.(json.data.variants || []);
    toast.success(isNew ? "Variant added successfully!" : "Variant updated successfully!");
  } catch (err) {
    toast.error(err.message || "Failed to update/add variant.");
    console.error(err); // 🔍 Extra logging
  }
};




  const clearAll = () => {
    setSelectedAttributes([]);
    setAttributeValues({});
    setOpenDropdown(null);
  };

  return (
    <div className="p-6 pb-28 space-y-6 relative">
      <Toaster position="top-right" />
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">🧩 Variant Generator</h2>
        <div className="flex gap-3">
          <button
            disabled={
              !selectedAttributes.length ||
              Object.values(attributeValues).some((a) => a.length === 0)
            }
            onClick={generateVariants}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          >
            Generate
          </button>
          <button
            onClick={clearAll}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <button
          onClick={() => setOpenDropdown((o) => (o === "attr" ? null : "attr"))}
          className="w-full p-2 border rounded bg-gray-50 flex justify-between"
        >
          Choose Attributes <ChevronDown size={18} />
        </button>
        {openDropdown === "attr" && (
          <div className="absolute w-full bg-white border rounded shadow mt-1 max-h-60 overflow-y-auto z-10">
            {Object.keys(attributeOptions).map((attr) => (
              <label
                key={attr}
                className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={selectedAttributes.includes(attr)}
                  onChange={() => {
                    setAttributeValues((prev) =>
                      prev[attr]
                        ? (({ [attr]: _, ...r }) => r)(prev)
                        : { ...prev, [attr]: [] }
                    );
                    setSelectedAttributes((prev) =>
                      prev.includes(attr)
                        ? prev.filter((a) => a !== attr)
                        : [...prev, attr]
                    );
                  }}
                />
                {attr}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {selectedAttributes.map((attr) => (
          <div key={attr} className="relative">
            <button
              onClick={() => setOpenDropdown((o) => (o === attr ? null : attr))}
              className="w-full p-2 border rounded bg-gray-50 flex justify-between"
            >
              {attr} Values <ChevronDown size={18} />
            </button>
            {openDropdown === attr && (
              <div className="absolute w-full bg-white border rounded shadow mt-1 max-h-60 overflow-y-auto z-10">
                {attributeOptions[attr].map((val) => (
                  <label
                    key={val}
                    className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={attributeValues[attr]?.includes(val)}
                      onChange={() =>
                        setAttributeValues((prev) => {
                          const arr = prev[attr] || [];
                          return {
                            ...prev,
                            [attr]: arr.includes(val)
                              ? arr.filter((v) => v !== val)
                              : [...arr, val],
                          };
                        })
                      }
                    />
                    {val}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {variants.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border mt-6">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Label</th>
                <th className="p-2 border">SKU</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Discounted</th>
                <th className="p-2 border">Stock</th>
                <th className="p-2 border">Image</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {variants.map((v, idx) => (
                <tr key={v.id}>
                  <td className="p-2 border">{v.combinationLabel}</td>
                  <td className="p-2 border">
                    <input
                      type="text"
                      value={v.sku}
                      onChange={(e) => handleChange(v.id, "sku", e.target.value)}
                      className="w-full border px-1 py-0.5"
                    />
                  </td>
                  <td className="p-2 border">
                    <input
                      type="number"
                      value={v.price}
                      onChange={(e) => handleChange(v.id, "price", e.target.value)}
                      className="w-full border px-1 py-0.5"
                    />
                  </td>
                  <td className="p-2 border">
                    <input
                      type="number"
                      value={v.discountedPrice}
                      onChange={(e) =>
                        handleChange(v.id, "discountedPrice", e.target.value)
                      }
                      className="w-full border px-1 py-0.5"
                    />
                  </td>
                  <td className="p-2 border">
                    <input
                      type="number"
                      value={v.stock}
                      onChange={(e) => handleChange(v.id, "stock", e.target.value)}
                      className="w-full border px-1 py-0.5"
                    />
                  </td>
                  <td className="p-2 border">
                    <label className="cursor-pointer inline-flex items-center space-x-1">
                      <ImagePlus size={20} />
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            handleVariantImageSelect(v.id, e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                    {v.imageUrl && (
                      <img
                        src={v.imageUrl}
                        alt="variant"
                        className="mt-1 w-10 h-10 object-cover rounded"
                      />
                    )}
                  </td>
                  <td className="p-2 border flex gap-2 items-center">
                    <button
                      onClick={() => deleteVariant(v.id, idx)}
                      title="Delete variant"
                    >
                      <Trash2 size={20} className="text-red-500 hover:text-red-700" />
                    </button>
                   <button
  onClick={() => handleSingleVariantUpdate(v, idx)}
  disabled={!v.modified}
  className={`text-xs px-2 py-1 rounded ${
    v.modified
      ? "bg-blue-500 hover:bg-blue-600 text-white"
      : "bg-green-500 text-white"
  }`}
>
  {v._id ? (v.modified ? "Update" : "Updated") : "Add"}
</button>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CombinationSection;

import React, { useState, useEffect, useContext } from "react";
import Layout from "../../components/Layout";
import { auth } from "../../data/allapi";
import { AuthContext } from "../../context/AuthContext";

const PincodeForm = () => {
  const { admintoken } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [productMap, setProductMap] = useState({});
  const [areas, setAreas] = useState([]);
  const [viewedProducts, setViewedProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    areaName: "",
    pincode: "",
    shippingStandard: "",
    shippingExpress: "",
    isAvailable: true,
    products: [],
  });

  const [selectAll, setSelectAll] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch(auth.ADMIN_GET_ALL_PRODUCT, {
      headers: { Authorization: `Bearer ${admintoken}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data)) {
          const titles = data.data.map(p => p.title);
          const map = {};
          data.data.forEach(p => (map[p.title] = p._id));
          setProducts(titles);
          setProductMap(map);
        }
      })
      .catch(console.error);
  }, [admintoken]);

  const fetchAreas = () => {
    fetch(auth.ADMIN_GETALL_DELIVERYAVAILABILITY, {
      headers: { Authorization: `Bearer ${admintoken}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data)) setAreas(data.data);
      })
      .catch(console.error);
  };

  useEffect(fetchAreas, [admintoken]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleProductToggle = prod => {
    setForm(prev => {
      const next = prev.products.includes(prod)
        ? prev.products.filter(p => p !== prod)
        : [...prev.products, prod];
      setSelectAll(next.length === products.length);
      return { ...prev, products: next };
    });
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setForm(prev => ({ ...prev, products: [] }));
      setSelectAll(false);
    } else {
      setForm(prev => ({ ...prev, products: [...products] }));
      setSelectAll(true);
    }
  };

 const handleSubmit = async () => {
  const { areaName, pincode, shippingStandard, shippingExpress, isAvailable, products } = form;

  if (!areaName.trim() || !pincode.trim() || !shippingStandard || !shippingExpress || !products.length) {
    return alert("Fill all fields and select at least one product.");
  }

  const productIds = products.map(t => productMap[t]).filter(Boolean);
  if (productIds.length !== products.length) return alert("Invalid product selected.");

  const payload = {
    productIds,
    pincode: pincode.trim(),
    deliveryOptions: [
      { type: "standard", price: +shippingStandard },
      { type: "oneDay", price: +shippingExpress },
    ],
    area: [areaName.trim()],
    availability: isAvailable,
  };

  // If editing, send editingId in payload or query param
  if (editingId) {
    payload._id = editingId; // Or use "id" if backend expects it that way
  }

  try {
    const res = await fetch(auth.ADMIN_SET_DELIVERY_AVAILABILITY, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admintoken}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.success) {
      alert(editingId ? "Updated successfully!" : "Saved successfully!");
      setForm({
        areaName: "",
        pincode: "",
        shippingStandard: "",
        shippingExpress: "",
        isAvailable: true,
        products: [],
      });
      setSelectAll(false);
      setEditingId(null);
      fetchAreas();
    } else {
      alert(data.message || "Save failed.");
    }
  } catch (e) {
    console.error(e);
    alert("Error saving.");
  }
};


  const handleEdit = area => {
    setForm({
      areaName: area.areas[0] || "",
      pincode: area.pincode,
      shippingStandard: area.deliveryOptions.find(o => o.type === "standard")?.price || "",
      shippingExpress: area.deliveryOptions.find(o => o.type === "oneDay")?.price || "",
      isAvailable: area.availability,
      products: area.products.map(p => p.title),
    });
    setSelectAll(area.products.length === products.length);
    setEditingId(area._id);
  };

  const confirmDelete = id => {
    setDeleteId(id);
    setShowConfirmDelete(true);
  };

  const executeDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`${auth.ADMIN_DELETE_DELIVERY}/${deleteId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const ret = await res.json();
      if (ret.success) {
        alert("Deleted");
        fetchAreas();
      } else {
        alert(ret.message || "Delete failed");
      }
    } catch (e) {
      console.error(e);
      alert("Error deleting");
    } finally {
      setDeleteId(null);
      setShowConfirmDelete(false);
    }
  };

  const handleViewProducts = productList => {
    setViewedProducts(productList.map(p => p.title));
    setShowModal(true);
  };

  return (
    <Layout>
      <div className="p-6 max-w-6xl mx-auto bg-white shadow space-y-6 rounded">
        <h2 className="text-xl font-bold">📍 Manage Delivery Areas</h2>

        {/* Form Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input name="areaName" placeholder="Area" value={form.areaName} onChange={handleChange} className="border p-2 rounded" />
          <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} className="border p-2 rounded" />
          <input name="shippingStandard" placeholder="Standard ₹" type="number" value={form.shippingStandard} onChange={handleChange} className="border p-2 rounded" />
          <input name="shippingExpress" placeholder="Express ₹" type="number" value={form.shippingExpress} onChange={handleChange} className="border p-2 rounded" />
          <label className="flex items-center space-x-2">
            <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} />
            <span>Available?</span>
          </label>

          <div className="col-span-full">
            <div className="flex justify-between items-center mb-1">
              <span>🧺 Select Products</span>
              <button type="button" onClick={toggleSelectAll} className="text-sm underline text-blue-600 hover:text-blue-800">
                {selectAll ? "Unselect All" : "Select All"}
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-48 overflow-y-auto border p-2 rounded">
              {products.length
                ? products.map((p, i) => (
                    <label key={i} className="flex items-center space-x-2">
                      <input type="checkbox" checked={form.products.includes(p)} onChange={() => handleProductToggle(p)} />
                      <span>{p}</span>
                    </label>
                  ))
                : <p>Loading...</p>}
            </div>
          </div>

          <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editingId ? "✏ Update Area" : "➕ Add Area"}
          </button>
        </div>

        {/* Data Table */}
        <div className="mt-8">
          <h3 className="font-semibold text-lg mb-4">📋 Saved Delivery Areas</h3>
          {areas.length ? (
            <table className="min-w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Areas</th>
                  <th className="p-2 border">Pincode</th>
                  <th className="p-2 border">Avail.</th>
                  <th className="p-2 border">Standard ₹</th>
                  <th className="p-2 border">Express ₹</th>
                  <th className="p-2 border"># Products</th>
                  <th className="p-2 border">View / Action</th>
                </tr>
              </thead>
              <tbody>
                {areas.map(a => {
                  const std = a.deliveryOptions.find(o => o.type === "standard")?.price || "-";
                  const oneDay = a.deliveryOptions.find(o => o.type === "oneDay")?.price || "-";
                  return (
                    <tr key={a._id}>
                      <td className="p-2 border">{a.areas.join(", ")}</td>
                      <td className="p-2 border">{a.pincode}</td>
                      <td className="p-2 border">{a.availability ? "✅" : "❌"}</td>
                      <td className="p-2 border">{std}</td>
                      <td className="p-2 border">{oneDay}</td>
                      <td className="p-2 border text-center">{a.products.length}</td>
                      <td className="p-2 border space-x-2">
                        <button onClick={() => handleViewProducts(a.products)} className="text-blue-600 hover:underline">View</button>
                        <button onClick={() => handleEdit(a)} className="text-green-600 hover:underline">Edit</button>
                        <button onClick={() => confirmDelete(a._id)} className="text-red-600 hover:underline">Delete</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p>No areas configured yet.</p>
          )}
        </div>
      </div>

      {/* Product View Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex justify-center items-center">
          <div className="bg-white rounded shadow-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto relative">
            <h4 className="text-lg font-semibold mb-4">🛍️ Products in This Area</h4>
            <ul className="list-disc list-inside space-y-1">
              {viewedProducts.length > 0 ? (
                viewedProducts.map((title, index) => (
                  <li key={index}>{title}</li>
                ))
              ) : (
                <li>No products found.</li>
              )}
            </ul>
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-md text-center">
            <p className="text-lg mb-4">Are you sure you want to delete this delivery area?</p>
            <div className="space-x-4">
              <button onClick={executeDelete} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Yes, Delete</button>
              <button onClick={() => setShowConfirmDelete(false)} className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default PincodeForm;

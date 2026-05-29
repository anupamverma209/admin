import { useState, useEffect, useContext } from "react";
import Layout from "../components/Layout";
import toast, { Toaster } from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";
import { auth } from "../data/allapi";

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [newCoupon, setNewCoupon] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minOrderAmount: "",
    startAt: "",
    expiresAt: "",
    isActive: true,
  });
  const [editingId, setEditingId] = useState(null);
  const { admintoken } = useContext(AuthContext);

  const fetchCoupons = async () => {
    try {
      const res = await fetch(auth.ADMIN_GET_ALL_COUPON, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
      });
      const data = await res.json();
      if (res.ok) setCoupons(data);
      else toast.error(data.message || "Failed to load coupons");
    } catch (err) {
      console.error(err);
      toast.error("Error fetching coupons");
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

 const handleAddOrUpdate = async (e) => {
  e.preventDefault();

  const url = editingId
    ? auth.ADMIN_UPDATE_COUPON // Do not replace :id
    : auth.ADMIN_CREATE_COUPON;
  const method = editingId ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admintoken}`,
      },
      body: JSON.stringify(
        editingId ? { ...newCoupon, id: editingId } : newCoupon // add id in body for update
      ),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success(editingId ? "Coupon updated!" : "Coupon created!");
      setNewCoupon({
        code: "",
        discountType: "percentage",
        discountValue: "",
        minOrderAmount: "",
        startAt: "",
        expiresAt: "",
        isActive: true,
      });
      setEditingId(null);
      fetchCoupons();
    } else {
      toast.error(data.message || "Operation failed");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error performing operation");
  }
};


  const handleDelete = async (id) => {
    if (!confirm("Delete this coupon?")) return;
    try {
      const res = await fetch(auth.ADMIN_DELETE_COUPON.replace(":id", id), {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Coupon deleted!");
        fetchCoupons();
      } else toast.error(data.message || "Delete failed");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting coupon");
    }
  };

  const toggleActive = async (coupon) => {
  try {
    const res = await fetch(auth.ADMIN_COUPON_TOGGLE, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admintoken}`,
      },
      body: JSON.stringify({ id: coupon._id }), // Send ID in body
    });
    const data = await res.json();
    if (res.ok) {
      toast.success(data.message || "Status updated!");
      fetchCoupons();
    } else {
      toast.error(data.message || "Toggle failed");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error toggling status");
  }
};


  const handleEditClick = (coupon) => {
    setEditingId(coupon._id);
    setNewCoupon({
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minOrderAmount: coupon.minOrderAmount,
      startAt: coupon.startAt.split("T")[0],
      expiresAt: coupon.expiresAt.split("T")[0],
      isActive: coupon.isActive,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <Layout>
      <Toaster position="top-right" />
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-[#0f2c5c]">🎁 Manage Coupons</h2>

        <form
          onSubmit={handleAddOrUpdate}
          className="grid md:grid-cols-6 gap-4 bg-white p-6 rounded-md shadow max-w-6xl"
        >
          <input
            type="text"
            required
            placeholder="Coupon Code"
            value={newCoupon.code}
            onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
            className="border rounded px-4 py-2"
          />

          <select
            value={newCoupon.discountType}
            onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value })}
            className="border rounded px-4 py-2"
          >
            <option value="percentage">%</option>
            <option value="flat">₹</option>
          </select>

          <input
            type="number"
            required
            placeholder="Discount Value"
            value={newCoupon.discountValue}
            onChange={(e) => setNewCoupon({ ...newCoupon, discountValue: e.target.value })}
            className="border rounded px-4 py-2"
          />

          <input
            type="number"
            required
            placeholder="Min Order ₹"
            value={newCoupon.minOrderAmount}
            onChange={(e) => setNewCoupon({ ...newCoupon, minOrderAmount: e.target.value })}
            className="border rounded px-4 py-2"
          />

          <input
            type="date"
            required
            value={newCoupon.startAt}
            onChange={(e) => setNewCoupon({ ...newCoupon, startAt: e.target.value })}
            className="border rounded px-4 py-2"
          />

          <input
            type="date"
            required
            value={newCoupon.expiresAt}
            onChange={(e) => setNewCoupon({ ...newCoupon, expiresAt: e.target.value })}
            className="border rounded px-4 py-2"
          />

          <div className="md:col-span-6 flex justify-end">
            <button
              type="submit"
              className={`px-6 py-2 rounded text-white ${
                editingId ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {editingId ? "Update Coupon" : "Add Coupon"}
            </button>
          </div>
        </form>

        <div className="overflow-x-auto bg-white shadow rounded-md">
          <table className="w-full text-sm text-center">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-4 text-left">Code</th>
                <th className="p-4">Type</th>
                <th className="p-4">Value</th>
                <th className="p-4">Min ₹</th>
                <th className="p-4">Start</th>
                <th className="p-4">Expires</th>
                <th className="p-4">Active</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr key={coupon._id} className="border-t hover:bg-gray-50">
                  <td className="p-4 text-left font-semibold">{coupon.code}</td>
                  <td className="p-4 capitalize">{coupon.discountType}</td>
                  <td className="p-4">
                    {coupon.discountType === "percentage"
                      ? `${coupon.discountValue}%`
                      : `₹${coupon.discountValue}`}
                  </td>
                  <td className="p-4">₹{coupon.minOrderAmount}</td>
                  <td className="p-4">{formatDate(coupon.startAt)}</td>
                  <td className="p-4">{formatDate(coupon.expiresAt)}</td>
                  <td className="p-4">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={coupon.isActive}
                        onChange={() => toggleActive(coupon)}
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600 relative"></div>
                    </label>
                  </td>
                  <td className="p-4 flex items-center justify-center gap-3">
                    <button
                      className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded"
                      onClick={() => handleEditClick(coupon)}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(coupon._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {coupons.length === 0 && (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-gray-500 italic">
                    No coupons available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Coupons;

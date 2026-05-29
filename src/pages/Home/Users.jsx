import React, { useContext, useEffect, useState } from "react";
import Layout from "../../components/Layout";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Papa from "papaparse";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";
import toast, { Toaster } from "react-hot-toast";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [viewOrdersUser, setViewOrdersUser] = useState(null);
  const [orderDetails, setOrderDetails] = useState([]);
  const { admintoken } = useContext(AuthContext);

  const fetchUsers = async () => {
    try {
      const res = await fetch(auth.ADMIN_GET_ALLUSERS, {
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const json = await res.json();
      if (json.success) {
        setUsers(json.data);
      } else {
        alert(json.message || "Failed to load users");
      }
    } catch (err) {
      console.error(err);
      alert("Error fetching users");
    }
  };

  useEffect(() => {
    if (admintoken) fetchUsers();
  }, [admintoken]);

  const toggleBlock = async (id) => {
    try {
      const res = await fetch(`${auth.ADMIN_BLOCK_UNBLOCK_USER}/${id}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const json = await res.json();
      if (json.success) {
        toast.success(json.message || "User status updated");
        fetchUsers();
      } else {
        toast.error(json.message || "Action failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  const handleViewOrders = async (user) => {
    try {
      const res = await fetch(auth.ADMIN_GET_SINGLE_USER_BY_ID, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${admintoken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: user._id }),
      });

      const json = await res.json();

      if (json.success) {
        setViewOrdersUser(user);
        setOrderDetails(json.data.orders || []);
      } else {
        toast.error(json.message || "Failed to fetch order details");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error fetching order details");
    }
  };

  const handleDeleteUser = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (!confirm) return;

    try {
      const res = await fetch(auth.ADMIN_DELETE_USERS, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${admintoken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const json = await res.json();
      if (json.success) {
        toast.success(json.message || "User deleted successfully");
        setUsers((prev) => prev.filter((u) => u._id !== id));
      } else {
        toast.error(json.message || "Failed to delete user");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting user");
    }
  };

  const exportToPDF = () => {
    const pdf = new jsPDF();
    autoTable(pdf, {
      head: [["User ID", "Name", "Email", "Phone", "Status", "Verified"]],
      body: filteredUsers.map((u) => [
        u._id,
        u.name,
        u.email,
        u.mobileNumber || "–",
        u.isActive ? "Active" : "Blocked",
        u.isEmailVerified ? "Yes" : "No",
      ]),
    });
    pdf.save("users.pdf");
  };

  const exportToCSV = () => {
    const csv = Papa.unparse(
      filteredUsers.map((u) => ({
        "User ID": u._id,
        Name: u.name,
        Email: u.email,
        Phone: u.mobileNumber,
        Status: u.isActive ? "Active" : "Blocked",
        Verified: u.isEmailVerified ? "Yes" : "No",
      }))
    );
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "users.csv";
    link.click();
  };

  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    const matches =
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u._id.includes(q);
    if (!matches) return false;
    if (!statusFilter) return true;
    return statusFilter === "Blocked" ? !u.isActive : u.isActive;
  });

  return (
    <Layout>
      <Toaster position="top-right" />
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-[#0f2c5c]">👥 Registered Users</h2>
          <div className="flex gap-2">
            <button onClick={exportToPDF} className="bg-red-600 text-white px-3 py-1 rounded">Export PDF</button>
            <button onClick={exportToCSV} className="bg-green-600 text-white px-3 py-1 rounded">Export CSV</button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Search by name, email or ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-4 py-2 rounded w-full md:w-1/3"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-4 py-2 rounded w-full md:w-1/4"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Blocked">Blocked</option>
          </select>
        </div>

        <div className="overflow-x-auto bg-white shadow rounded-lg" id="user-table">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">User ID</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Phone</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Verified</th>
                <th className="p-4 text-left">Blocked</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length ? filteredUsers.map((u) => (
                <tr key={u._id} className={`border-t ${!u.isActive ? "bg-red-50" : "hover:bg-gray-50"}`}>
                  <td className="p-4">{u._id}</td>
                  <td className="p-4">{u.name}</td>
                  <td className="p-4">{u.email}</td>
                  <td className="p-4">{u.mobileNumber || "–"}</td>
                  <td className="p-4">
                    <span className={`font-medium ${u.isActive ? "text-green-600" : "text-red-600"}`}>
                      {u.isActive ? "Active" : "Blocked"}
                    </span>
                  </td>
                  <td className="p-4">{u.isEmailVerified ? "✅" : "❌"}</td>
                  <td className="p-4">{!u.isActive ? "Yes" : "No"}</td>
                  <td className="p-4 text-center space-x-2">
                    <button
                      onClick={() => toggleBlock(u._id)}
                      className={`px-4 py-1 rounded ${u.isActive ? "bg-red-600" : "bg-green-600"} text-white`}
                    >
                      {u.isActive ? "Block" : "Unblock"}
                    </button>
                    <button onClick={() => handleViewOrders(u)} className="text-blue-600 hover:underline">View Orders</button>
                    <button onClick={() => handleDeleteUser(u._id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-gray-500">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Orders Modal */}
      {viewOrdersUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full p-6 overflow-y-auto max-h-[90vh] relative">
            <button
              onClick={() => setViewOrdersUser(null)}
              className="absolute top-2 right-4 text-gray-700 hover:text-black text-xl font-bold"
            >
              ✖
            </button>
            <h3 className="text-xl font-bold mb-4">
              Orders for: <span className="text-blue-700">{viewOrdersUser.name}</span>
            </h3>
            {orderDetails.length > 0 ? (
              orderDetails.map((order) => (
                <div key={order._id} className="border border-gray-300 p-4 mb-4 rounded-md">
                  <p><strong>Order ID:</strong> {order._id}</p>
                  <p><strong>Total:</strong> ₹{order.totalAmount}</p>
                  <p><strong>Payment:</strong> {order.paymentMethod} ({order.paymentStatus})</p>
                  <p><strong>Status:</strong> {order.orderStatus}</p>
                  <p><strong>Paid:</strong> {order.isPaid ? "✅ Yes" : "❌ No"}</p>
                  <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleString()}</p>

                  {/* Shipping Address Info */}
                  <div className="mt-4 p-3 bg-gray-50 rounded">
                    <h4 className="font-semibold mb-2">Shipping Address</h4>
                    <p><strong>Street Address:</strong> {order.shippingAddress?.streetAddress || "–"}</p>
                    <p><strong>City:</strong> {order.shippingAddress?.city || "–"}</p>
                    <p><strong>State:</strong> {order.shippingAddress?.state || "–"}</p>
                    <p><strong>Postal Code:</strong> {order.shippingAddress?.postalCode || "–"}</p>
                    <p><strong>Phone:</strong> {order.shippingAddress?.phone || "–"}</p>
                    {order.shippingAddress?.landmark && <p><strong>Landmark:</strong> {order.shippingAddress.landmark}</p>}
                    {order.shippingAddress?.type && <p><strong>Address Type:</strong> {order.shippingAddress.type}</p>}
                  </div>

                  <div className="mt-4">
                    <p><strong>Items:</strong></p>
                    <ul className="list-disc ml-5">
                      {order.orderItems.map((item) => (
                        <li key={item._id}>
                          {item.product.title} × {item.quantity} — ₹{item.price}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))
            ) : (
              <p>No orders found.</p>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Users;

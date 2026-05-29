import { useState, useEffect, useContext } from "react";
import Layout from "../../components/Layout";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Papa from "papaparse";
import { useNavigate } from "react-router-dom";
import { auth } from "../../data/allapi";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrders, setSelectedOrders] = useState([]);
  const navigate = useNavigate();
  const { admintoken } = useContext(AuthContext);

  const ORDER_STATUSES = [
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
    "Refunded",
    "Refund Processing",
  ];

  const fetchOrders = async () => {
    try {
      const res = await fetch(auth.GET_ALL_ORDERS, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setOrders(
          data.orders.map((o) => ({
            ...o,
            id: o._id,
            total: o.totalAmount,
            user: o.user.name,
            products: o.orderItems.map((item) => item.product.title),
            paymentStatus: o.paymentStatus || (o.isPaid ? "Paid" : "Unpaid"),
            status: o.orderStatus,
            statusHistory: o.statusHistory || [],
          }))
        );
      } else {
        toast.error(data.message || "Failed to fetch orders");
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      toast.error("Error fetching orders");
    }
  };

  useEffect(() => {
    if (admintoken) fetchOrders();
  }, [admintoken]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${auth.ADMIN_UPDATE_ORDER_STATUS}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ orderId: id, newStatus }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(`Status updated to ${newStatus}`);
        setOrders((prev) =>
          prev.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status: newStatus,
                  statusHistory: [
                    ...(o.statusHistory || []),
                    {
                      status: newStatus,
                      date: new Date().toISOString().split("T")[0],
                    },
                  ],
                }
              : o
          )
        );
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (err) {
      toast.error("Error updating status");
      console.error("Status update failed:", err);
    }
  };

  const handleCheckbox = (id) => {
    setSelectedOrders((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const confirmDelete = () =>
    new Promise((resolve, reject) => {
      const id = toast(
        (t) => (
          <div className="flex flex-col gap-2 px-4 py-3 bg-white rounded shadow-md max-w-xs mx-auto text-center">
            <span className="font-semibold text-gray-700">
              Are you sure you want to delete {selectedOrders.length} orders?
            </span>
            <div className="flex justify-center gap-4 mt-3">
              <button
                className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400 transition"
                onClick={() => {
                  toast.dismiss(id);
                  reject();
                }}
              >
                Cancel
              </button>
              <button
                className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
                onClick={() => {
                  toast.dismiss(id);
                  resolve();
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        ),
        {
          position: "top-center",
          duration: Infinity,
          closeOnClick: false,
          style: { zIndex: 9999 },
        }
      );
    });

    const handleBulkDelete = async () => {
      if (selectedOrders.length === 0) return;
    
      try {
        await confirmDelete();
    
        console.log("Deleting orders:", selectedOrders);
    
        const res = await fetch(auth.ADMIN_DELETE_ORDER, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admintoken}`,
          },
          body: JSON.stringify({ orderIds: selectedOrders }),
        });
    
        const data = await res.json();
    
        if (data.success) {
          toast.success(`Deleted ${data.deleted.length} orders`);
          setSelectedOrders([]);
          fetchOrders();
        } else {
          toast.error(data.message || "Some orders couldn't be deleted");
          console.warn("Skipped:", data.skipped || []);
        }
      } catch (err) {
        console.error("Bulk delete error:", err);
      }
    };
    

  const exportToPDF = () => {
    const pdf = new jsPDF();
    autoTable(pdf, {
      head: [["Order ID", "Customer", "Products", "Total", "Status", "Payment"]],
      body: filteredOrders.map((o) => [
        o.id,
        o.user,
        o.products.join(", "),
        `₹${o.total}`,
        o.status,
        o.paymentStatus,
      ]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [15, 44, 92] },
      margin: { top: 20 },
    });
    pdf.save("orders.pdf");
  };

  const exportToCSV = () => {
    const csv = Papa.unparse(
      filteredOrders.map((o) => ({
        "Order ID": o.id,
        Customer: o.user,
        Products: o.products.join(", "),
        Total: `₹${o.total}`,
        Status: o.status,
        Payment: o.paymentStatus,
      }))
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "orders.csv";
    link.click();
  };

  const handlePrintReceipt = (order) => {
    window.open(`/invoice/${order.id}?print=1`, "_blank");
  };

  const handleViewInvoice = (order) => {
    navigate(`/invoice/${order.id}`);
  };

  const filteredOrders = orders.filter(
    (o) =>
      (o.user.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter ? o.status === statusFilter : true)
  );

  const statusColor = (status) => {
    switch (status) {
      case "Processing":
        return "bg-yellow-100 text-yellow-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      case "Refunded":
        return "bg-purple-100 text-purple-800";
      case "Refund Processing":
        return "bg-pink-100 text-pink-800";
      default:
        return "";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-[#0f2c5c]">📦 All Orders</h2>
          <div className="flex gap-2">
            <button
              onClick={exportToPDF}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Export PDF
            </button>
            <button
              onClick={exportToCSV}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Export CSV
            </button>
            <button
              onClick={handleBulkDelete}
              disabled={selectedOrders.length === 0}
              className="bg-gray-700 text-white px-3 py-1 rounded disabled:opacity-50"
            >
              Delete Selected
            </button>
          </div>
        </div>

        <div className="flex gap-4 flex-wrap">
          <input
            type="text"
            placeholder="Search by user or order ID"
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
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="w-full text-sm border">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3 border">
                  <input
                    type="checkbox"
                    checked={
                      selectedOrders.length === orders.length && orders.length > 0
                    }
                    onChange={(e) =>
                      setSelectedOrders(
                        e.target.checked ? orders.map((o) => o.id) : []
                      )
                    }
                  />
                </th>
                <th className="p-3 border">Order ID</th>
                <th className="p-3 border">👤 Customer</th>
                <th className="p-3 border">🛍️ Products</th>
                <th className="p-3 border">💳 Total</th>
                <th className="p-3 border">📦 Status</th>
                <th className="p-3 border">💰 Payment</th>
                <th className="p-3 border text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t text-center hover:bg-gray-50"
                >
                  <td className="p-3 border">
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => handleCheckbox(order.id)}
                    />
                  </td>
                  <td className="p-3 border font-medium text-gray-800">
                    {order.id}
                  </td>
                  <td className="p-3 border">{order.user}</td>
                  <td className="p-3 border">{order.products.join(", ")}</td>
                  <td className="p-3 border font-semibold text-green-700">
                    ₹{order.total}
                  </td>
                  <td className="p-3 border">
                    <select
                      className={`border rounded px-2 py-1 ${statusColor(
                        order.status
                      )}`}
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td
                    className={`p-3 border font-medium ${
                      order.paymentStatus === "Paid"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {order.paymentStatus}
                  </td>
                  <td className="p-3 border space-x-2">
                    <button
                      className="text-green-700 hover:underline px-2"
                      onClick={() => handlePrintReceipt(order)}
                    >
                      Print Receipt
                    </button>
                    <button
                      className="text-blue-700 hover:underline px-2"
                      onClick={() => handleViewInvoice(order)}
                    >
                      View Invoice
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-6 text-gray-400">
                    No orders found.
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

export default Orders;

import React, { useState } from "react";
import Layout from "../../components/Layout";
import { Banknote, X } from "lucide-react";

const demoTransactions = [
  {
    id: "TXN001",
    user: "Riya Jain",
    email: "riya@email.com",
    orderId: "ORD123",
    amount: 1500,
    method: "UPI",
    status: "Success",
    date: "2025-07-08",
  },
  {
    id: "TXN002",
    user: "Arjun Mehta",
    email: "arjun@email.com",
    orderId: "ORD124",
    amount: 2999,
    method: "Card",
    status: "Pending",
    date: "2025-07-09",
  },
];
const Detail = ({ label, value }) => (
  <div className="flex justify-between border-b pb-1">
    <span className="text-gray-500 font-medium">{label}</span>
    <span className="text-gray-800 font-semibold text-right">{value}</span>
  </div>
);

const TransactionPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedTxn, setSelectedTxn] = useState(null); // for modal

  const filtered = demoTransactions.filter((txn) => {
    const matchesSearch =
      txn.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === "All" || txn.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const statusBadge = (status) => {
    const color =
      status === "Success"
        ? "bg-green-100 text-green-700"
        : status === "Failed"
        ? "bg-red-100 text-red-700"
        : "bg-yellow-100 text-yellow-700";

    return (
      <span className={`text-xs px-2 py-1 rounded-full font-medium ${color}`}>
        {status}
      </span>
    );
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <Banknote size={24} />
            Transactions
          </h1>
          <span className="text-sm text-gray-500">
            Total: {filtered.length} results
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <input
            type="text"
            placeholder="Search by name, email, or TXN ID"
            className="border px-4 py-2 rounded-md w-full md:w-1/3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border rounded-md px-4 py-2 text-sm"
          >
            <option value="All">All Status</option>
            <option value="Success">Success</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white shadow rounded-md overflow-hidden">
          <table className="w-full table-auto text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="px-4 py-2 text-left">TXN ID</th>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Order</th>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Method</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-gray-500">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filtered.map((txn) => (
                  <tr key={txn.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{txn.id}</td>
                    <td className="px-4 py-2">{txn.user}</td>
                    <td className="px-4 py-2">{txn.orderId}</td>
                    <td className="px-4 py-2">₹{txn.amount}</td>
                    <td className="px-4 py-2">{txn.method}</td>
                    <td className="px-4 py-2">{statusBadge(txn.status)}</td>
                    <td className="px-4 py-2 text-xs text-gray-500">
                      {new Date(txn.date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => setSelectedTxn(txn)}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {selectedTxn && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl w-[90%] max-w-md shadow-[8px_8px_15px_rgba(0,0,0,0.15),-4px_-4px_10px_rgba(255,255,255,0.8)] relative animate-fadeIn">
              {/* ❌ Close Button */}
              <button
                onClick={() => setSelectedTxn(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition"
                title="Close"
              >
                <X size={22} />
              </button>

              {/* 🧾 Modal Header */}
              <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
                💳 Transaction Details
              </h2>

              {/* 📋 Transaction Details */}
              <div className="space-y-4 text-[15px] text-gray-700">
                <Detail label="Transaction ID" value={selectedTxn.id} />
                <Detail label="User" value={selectedTxn.user} />
                <Detail label="Email" value={selectedTxn.email} />
                <Detail label="Order ID" value={selectedTxn.orderId} />
                <Detail label="Amount" value={`₹${selectedTxn.amount}`} />
                <Detail label="Payment Method" value={selectedTxn.method} />
                <Detail
                  label="Status"
                  value={statusBadge(selectedTxn.status)}
                />
                <Detail
                  label="Date"
                  value={new Date(selectedTxn.date).toLocaleDateString("en-IN")}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TransactionPage;

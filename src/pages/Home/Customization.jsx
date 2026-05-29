import React, { useContext, useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const AdminCustomizationRequests = () => {
  const { admintoken } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [selected, setSelected] = useState(null);

  const openModal = (req) => setSelected(req);
  const closeModal = () => setSelected(null);

  // Fetch from API
  useEffect(() => {
    if (!admintoken) return;
    fetchRequests();
  }, [admintoken]);

  const fetchRequests = async () => {
    try {
      const res = await fetch(auth.ADMIN_GET_ALL_CUSTOM_MESSAGES, {
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setRequests(json.data);
      } else {
        console.error("Failed to fetch:", json.message);
      }
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customization request?"
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${auth.ADMIN_DELETE_CUSTOM_MESSAGE}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setRequests((prev) => prev.filter((req) => req._id !== id));
        alert("Request deleted successfully.");
      } else {
        alert("Failed to delete: " + json.message);
      }
    } catch (err) {
      console.error("Error deleting request", err);
      alert("Something went wrong while deleting.");
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Customization Requests</h2>
        <table className="w-full table-auto border-collapse border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Mobile</th>
              <th className="p-2">Email</th>
              <th className="p-2">Reference</th>
              <th className="p-2">Message</th>
              <th className="p-2">Image</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req._id} className="border-t border-gray-300">
                <td className="p-2">{req.mobileNumber || "-"}</td>
                <td className="p-2">{req.email || "-"}</td>
                <td className="p-2 truncate max-w-xs">{req.link || "—"}</td>
                <td className="p-2 truncate max-w-[150px]">{req.message}</td>
                <td className="p-2">
                  <img
                    src={req.image.url}
                    alt="upload"
                    className="w-14 h-14 object-cover rounded"
                  />
                </td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => openModal(req)}
                    className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(req._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No customization requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Modal */}
        {selected && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-lg relative">
              <button
                onClick={closeModal}
                className="absolute top-2 right-3 text-gray-500 text-xl"
              >
                &times;
              </button>
              <h3 className="text-lg font-bold mb-3">Request Details</h3>
              <p><strong>Mobile:</strong> {selected.mobileNumber}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Reference Link:</strong> {selected.link || "—"}</p>
              <p><strong>Message:</strong> {selected.message}</p>
              <div className="mt-3">
                <strong>Uploaded Image:</strong>
                <img
                  src={selected.image.url}
                  alt="Uploaded"
                  className="w-full mt-2 rounded"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminCustomizationRequests;

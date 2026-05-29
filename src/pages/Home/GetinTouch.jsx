import React, { useContext, useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";
import { toast } from "react-hot-toast";

const AdminContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { admintoken } = useContext(AuthContext);

  useEffect(() => {
    if (!admintoken) return;

    const fetchContacts = async () => {
      try {
        const res = await fetch(auth.ADMIN_GETALL_CONTACT_MESSAGE, {
          headers: {
            Authorization: `Bearer ${admintoken}`,
          },
        });

        const json = await res.json();
        if (res.ok && json.success) {
          const formatted = json.data.map((item) => ({
            _id: item._id,
            fullName: item.name || "—",
            email: item.email || "—",
            phone: item.phone || "—",
            category: item.status || "—",
            subject: item.subject || "—",
            message: item.message || "—",
          }));
          setContacts(formatted);
        } else {
          console.error("Failed to fetch contacts:", json.message);
        }
      } catch (err) {
        console.error("Error fetching contact data:", err);
      }
    };

    fetchContacts();
  }, [admintoken]);

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this contact?");
    if (!confirm) return;

    try {
      const res = await fetch(`${auth.ADMIN_DELETE_CONTACT_MESSAGES}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setContacts((prev) => prev.filter((c) => c._id !== id));
        toast.success("Contact deleted successfully");
      } else {
        toast.error(json.message || "Failed to delete");
      }
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("An error occurred while deleting");
    }
  };

  const handleView = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedContact(null);
    setShowModal(false);
  };

  return (
    <Layout>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Submitted Contact Forms</h2>
        <table className="w-full border border-gray-300 rounded shadow">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Phone</th>
              <th className="p-2 text-left">Category</th>
              <th className="p-2 text-left">Subject</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((entry) => (
              <tr key={entry._id} className="border-t border-gray-300">
                <td className="p-2">{entry.fullName}</td>
                <td className="p-2">{entry.email}</td>
                <td className="p-2">{entry.phone}</td>
                <td className="p-2">{entry.category}</td>
                <td className="p-2">{entry.subject}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => handleView(entry)}
                    className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(entry._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {showModal && selectedContact && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-lg relative">
              <button
                onClick={closeModal}
                className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl"
              >
                &times;
              </button>
              <h3 className="text-xl font-semibold mb-4">Contact Details</h3>
              <p><strong>Name:</strong> {selectedContact.fullName}</p>
              <p><strong>Email:</strong> {selectedContact.email}</p>
              <p><strong>Phone:</strong> {selectedContact.phone}</p>
              <p><strong>Category:</strong> {selectedContact.category}</p>
              <p><strong>Subject:</strong> {selectedContact.subject}</p>
              <p><strong>Message:</strong> {selectedContact.message}</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminContactList;

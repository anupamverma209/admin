import { useState, useEffect, useContext } from "react";
import Layout from "../../components/Layout";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";
import toast, { Toaster } from "react-hot-toast";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const { admintoken } = useContext(AuthContext);

  useEffect(() => {
    if (!admintoken) return;

    const fetchReviews = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_ALL_REVIEWS, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${admintoken}`,
          },
        });

        const json = await res.json();
        if (json.success) {
          const sorted = json.data.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setReviews(sorted);
        } else {
          toast.error(json.message || "Failed to fetch reviews");
        }
      } catch (error) {
        console.error("Fetch Error:", error);
        toast.error("Something went wrong while fetching reviews");
      }
    };

    fetchReviews();
  }, [admintoken]);

  const handleDelete = (id) => {
    toast(
      (t) => (
        <span className="flex flex-col gap-2">
          <span>Are you sure you want to delete this review?</span>
          <div className="flex justify-end gap-3">
            <button
              className="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded text-sm"
              onClick={() => toast.dismiss(t.id)}
            >
              Cancel
            </button>
            <button
              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
              onClick={() => {
                toast.dismiss(t.id);
                deleteReview(id);
              }}
            >
              Yes, Delete
            </button>
          </div>
        </span>
      ),
      { duration: 10000 }
    );
  };

  const deleteReview = async (id) => {
    try {
      const res = await fetch(auth.ADMIN_DELETE_REVIEW, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ id: id }),
      });

      const json = await res.json();
      if (json.success) {
        setReviews((prev) => prev.filter((r) => r._id !== id));
        toast.success("Review deleted successfully");
      } else {
        toast.error(json.message || "Failed to delete review");
      }
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Something went wrong while deleting review");
    }
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  return (
    <Layout>
      <Toaster position="top-right" />
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-[#0f2c5c]">📝 Product Reviews</h2>

        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">User</th>
                <th className="p-4 text-left">Review</th>
                <th className="p-4 text-left">Time</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <tr
                    key={review._id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-4">{review.product?.title || "–"}</td>
                    <td className="p-4">{review.user?.name || "Anonymous"}</td>
                    <td className="p-4">{review.review}</td>
                    <td className="p-4 font-medium text-gray-700">
                      {formatDate(review.createdAt)}
                    </td>
                    <td className="p-4 text-center space-x-2">
                      <button
                        onClick={() => handleDelete(review._id)}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="p-6 text-center text-gray-500 italic"
                  >
                    No reviews available.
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

export default Reviews;

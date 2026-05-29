import React, { useContext, useState, useEffect } from "react";
import Layout from "../../components/Layout";
import toast, { Toaster } from "react-hot-toast";
import { auth } from "../../data/allapi";
import { AuthContext } from "../../context/AuthContext";

const AddBlog = () => {
  const { admintoken } = useContext(AuthContext);

  const [blog, setBlog] = useState({
    title: "",
    category: "",
    content: "",
    coverImage: null,
  });

  const [liveBlogs, setLiveBlogs] = useState([]);
  const [fetchedBlogs, setFetchedBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // Reusable function to fetch blogs
  const fetchBlogs = async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await fetch(auth.ADMIN_GET_ALL_BLOGS, {
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.blogs)) {
        setFetchedBlogs(data.blogs);
      } else {
        setFetchError(data.message || "Failed to fetch blogs");
      }
    } catch (error) {
      setFetchError("Something went wrong while fetching blogs");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [admintoken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBlog((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setBlog((prev) => ({ ...prev, coverImage: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, category, content, coverImage } = blog;
    if (!title || !category || !content || !coverImage) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("categories", category);
      formData.append("coverImage", coverImage);

      let url = auth.ADMIN_BLOG_POST;
      let method = "POST";

      if (isEditing) {
        url = auth.ADMIN_UPDATE_BLOG;
        method = "PUT";
        formData.append("id", editId);
      }

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
        body: formData,
      });

      const json = await res.json();

      if (json.success) {
        toast.success(isEditing ? "Blog updated!" : "Blog created!");
        setBlog({
          title: "",
          category: "",
          content: "",
          coverImage: null,
        });
        setIsEditing(false);
        setEditId(null);
        fetchBlogs(); // Refresh after save or update
      } else {
        toast.error(json.message || "Failed to save blog");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error");
    }
  };

  const handleEdit = (blogToEdit) => {
    setBlog({
      title: blogToEdit.title || "",
      category:
        Array.isArray(blogToEdit.categories) && blogToEdit.categories.length > 0
          ? blogToEdit.categories[0]
          : "",
      content: blogToEdit.content || "",
      coverImage: blogToEdit.coverImage?.url || null,
    });
    setIsEditing(true);
    setEditId(blogToEdit._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    toast(
      (t) => (
        <div className="text-sm">
          <p>Are you sure you want to delete this blog?</p>
          <div className="mt-2 flex justify-end gap-2">
            <button
              className="bg-gray-200 px-3 py-1 rounded text-xs"
              onClick={() => toast.dismiss(t.id)}
            >
              No
            </button>
            <button
              className="bg-red-600 text-white px-3 py-1 rounded text-xs"
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  const res = await fetch(auth.ADMIN_DELETE_BLOG, {
                    method: "DELETE",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${admintoken}`,
                    },
                    body: JSON.stringify({ id }),
                  });
  
                  const json = await res.json();
  
                  if (json.success) {
                    toast.success("Blog deleted successfully");
                    fetchBlogs();
                  } else {
                    toast.error(json.message || "Failed to delete blog");
                  }
                } catch (error) {
                  toast.error("Server error");
                }
              }}
            >
              Yes, Delete
            </button>
          </div>
        </div>
      ),
      {
        duration: 10000,
      }
    );
  };
  

  const combinedBlogs = [
    ...liveBlogs,
    ...fetchedBlogs.filter((fb) => !liveBlogs.some((lb) => lb._id === fb._id)),
  ];

  return (
    <Layout>
      <Toaster position="top-right" />
      <div className="p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-2">
          {isEditing ? "✏️ Edit Blog" : "📝 Add New Blog"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-6 rounded-xl shadow mb-10"
        >
          {/* Cover Image */}
          <div>
            <label className="block mb-1 font-medium text-sm text-gray-700">
              Cover Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="border px-3 py-2 rounded w-full"
            />
            {blog.coverImage && (
              <img
                src={
                  typeof blog.coverImage === "string"
                    ? blog.coverImage
                    : URL.createObjectURL(blog.coverImage)
                }
                alt="Preview"
                className="mt-3 h-32 object-cover rounded"
              />
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block mb-1 font-medium text-sm text-gray-700">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={blog.title}
              onChange={handleChange}
              className="border px-4 py-2 rounded w-full"
              placeholder="Enter blog title"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-1 font-medium text-sm text-gray-700">
              Category
            </label>
            <select
              name="category"
              value={blog.category}
              onChange={handleChange}
              className="border px-4 py-2 rounded w-full"
              required
            >
              <option value="">Select category</option>
              <option value="Wood">Wood</option>
              <option value="Textile">Textile</option>
              <option value="Metal">Metal</option>
              <option value="Clay">Clay</option>
              <option value="Glass">Glass</option>
              <option value="Culture">Culture</option>
              <option value="Tips">Tips</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Content */}
          <div>
            <label className="block mb-1 font-medium text-sm text-gray-700">
              Content
            </label>
            <textarea
              name="content"
              value={blog.content}
              onChange={handleChange}
              className="border px-4 py-2 rounded w-full min-h-[150px]"
              placeholder="Write your blog content here..."
              required
            />
          </div>

          <div className="text-right">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow"
            >
              {isEditing ? "Update Blog" : "Publish Blog"}
            </button>
          </div>
        </form>

        {/* Blog List */}
        <div>
          <h3 className="text-xl font-semibold mb-4">📚 Blogs Preview</h3>
          {isLoading ? (
            <p className="text-gray-500">Loading blogs...</p>
          ) : fetchError ? (
            <p className="text-red-600">{fetchError}</p>
          ) : combinedBlogs.length === 0 ? (
            <p className="text-gray-500">No blogs published yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {combinedBlogs.map((item) => (
                <div
                  key={item._id}
                  className="border rounded-lg shadow-sm p-4 bg-white relative group"
                >
                  {item.coverImage?.url && (
                    <img
                      src={item.coverImage.url}
                      alt={item.title}
                      className="h-40 w-full object-cover rounded mb-3"
                    />
                  )}
                  <h4 className="text-lg font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    📂 <strong>Category:</strong>{" "}
                    {Array.isArray(item.categories)
                      ? item.categories.join(", ")
                      : "N/A"}
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    {item.content?.slice(0, 100)}...
                  </p>
                  <div className="flex justify-between mt-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-blue-600 text-sm font-medium hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="text-red-600 text-sm font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AddBlog;

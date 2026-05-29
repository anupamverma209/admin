import React, { useState, useEffect, useContext } from "react";
import Layout from "../../components/Layout";
import CombinationSection from "../../components/CombinationSection";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const AddProduct = () => {
const { productid } = useParams();
  const { admintoken } = useContext(AuthContext);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  const [hasVariants, setHasVariants] = useState(false);
  const [isProductSaved, setIsProductSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState({
    name: "",
    subTitle: "",
    description: "",
    price: "",
    salePrice: "",
    quantity: "",
    tag: "Handmade",
    category: "",
    subcategory: "",
    materials: "",
    artisan: "",
    images: [],
    variants: [],
    status: "Pending",
    isFeatured: false, // ✅ Added field
  });

  const [imagePreviews, setImagePreviews] = useState([]);

  useEffect(() => {
    fetch(auth.ADMIN_GET_ALL_CATEGORY)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          setCategories(data.categories || []);
        } else {
          throw new Error("Failed to load categories");
        }
      })
      .catch((err) => alert(err.message));
  }, []);

  useEffect(() => {
    if (!product.category) {
      setSubcategories([]);
      setProduct((prev) => ({ ...prev, subcategory: "" }));
      return;
    }
    const selectedCat = categories.find((cat) => cat._id === product.category);
    if (selectedCat) {
      const publishedSubs = (selectedCat.subCategories || []).filter(
        (sub) => sub.published
      );
      setSubcategories(publishedSubs);
      if (!publishedSubs.some((sub) => sub._id === product.subcategory)) {
        setProduct((prev) => ({ ...prev, subcategory: "" }));
      }
    } else {
      setSubcategories([]);
      setProduct((prev) => ({ ...prev, subcategory: "" }));
    }
  }, [product.category, categories]);

  useEffect(() => {
    if (!productid) return;
    setLoading(true);
    fetch(`${auth.ADMIN_GETSINGLE_PRODUCT}/${productid}`, {
      headers: { Authorization: `Bearer ${admintoken}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((resData) => {
        const data = resData.data;

        let validStatus = data.status;
        const allowedStatuses = ["Pending", "Approved", "Rejected"];
        if (!allowedStatuses.includes(validStatus)) {
          validStatus = "Approved";
        }

        setProduct({
          name: data.title,
          subTitle: data.subTitle || data.title,
          description: data.description,
          price: data.price,
          salePrice: data.discountedPrice ?? "",
          quantity: data.stock,
          tag: data.isHandmade ? "Handmade" : (data.tags?.[0] || ""),
          category: data.category._id,
          subcategory: data.subCategory._id,
          materials: data.material,
          artisan: data.artisan?.name || "",
          images: [],
          variants: data.variants || [],
          status: validStatus,
          isFeatured: data.isFeatured || false, // ✅ Handle fetched value
        });

        setImagePreviews(data.images.map((img) => img.url));
        setHasVariants((data.variants || []).length > 0);
        setIsProductSaved(true);
      })
      .catch((err) => alert(err.message))
      .finally(() => setLoading(false));
  }, [productid, admintoken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setProduct((prev) => ({ ...prev, images: files }));
    setImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleVariantsUpdate = (variants) => {
    setProduct((prev) => ({ ...prev, variants }));
  };

  const handleVariantRightClick = async (updatedVariants) => {
    if (!productid) {
      alert("Save the product first before updating variants.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${auth.ADMIN_UPDATE_VARIANTS}/${productid}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify(updatedVariants),
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Failed to update variants");
      }
      alert("Variants updated successfully");
      setProduct((prev) => ({ ...prev, variants: updatedVariants }));
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const miss = [];
    if (!product.name.trim()) miss.push("Product Name");
    if (!product.subTitle.trim()) miss.push("Sub-Title");
    if (!product.description.trim()) miss.push("Description");
    if (!product.price) miss.push("Price");
    if (!product.salePrice) miss.push("Sale Price");
    if (!product.quantity) miss.push("Quantity");
    if (!product.category) miss.push("Category");
    if (!product.subcategory) miss.push("Subcategory");
    if (!product.materials.trim()) miss.push("Materials");
    if (!product.artisan.trim()) miss.push("Artisan");
    if (!imagePreviews.length) miss.push("Images");
    if (!product.status) miss.push("Status");

    if (miss.length) {
      alert(`Please fill out: ${miss.join(", ")}`);
      return;
    }

    const fd = new FormData();

    fd.append("title", product.name);
    fd.append("subTitle", product.subTitle);
    fd.append("description", product.description);
    fd.append("price", product.price);
    fd.append("discountedPrice", product.salePrice);
    fd.append("stock", product.quantity);
    fd.append("category", product.category);
    fd.append("subCategory", product.subcategory);
    fd.append("material", product.materials);
    fd.append("artisanName", product.artisan);
    fd.append("artisanOrigin", product.artisanOrigin || "");
    fd.append("tags", JSON.stringify([product.tag]));
    fd.append("isFeatured", product.isFeatured); // ✅ Add isFeatured

    const allowedStatuses = ["Pending", "Approved", "Rejected"];
    const statusToSend = allowedStatuses.includes(product.status)
      ? product.status
      : "Approved";
    fd.append("status", statusToSend);

    if (product.variants.length) {
      fd.append("variants", JSON.stringify(product.variants));
    }

    product.images.forEach((file) => {
      fd.append("images", file);
    });

    const method = productid ? "PUT" : "POST";
    const endpoint = productid
      ? `${auth.ADMIN_UPDATE_PRODUCT}/${productid}`
      : auth.ADMIN_CREATE_PRODUCT;

    setLoading(true);
    fetch(endpoint, {
      method,
      headers: {
        Authorization: `Bearer ${admintoken}`,
      },
      body: fd,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        return res.json();
      })
      .then(() => {
        alert(`✅ Product ${productid ? "updated" : "added"}!`);
        setIsProductSaved(true);
        navigate("/products");
      })
      .catch((err) => alert(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <Layout>
      <div className="fixed right-0 top-0 h-screen z-50 w-[calc(100%-250px)] bg-white shadow-xl border-l flex flex-col">
        <div className="flex justify-between items-center p-4 border-b bg-white">
          <h2 className="text-xl font-bold">
            {productid ? "Edit Product" : "Add New Product"}
          </h2>
          <button onClick={() => navigate("/products")} className="text-red-600">
            ✂️
          </button>
        </div>

        <div className="flex gap-10 border-b px-6 pt-4 text-sm font-medium">
          <span
            onClick={() => setActiveTab("basic")}
            className={`pb-1 cursor-pointer ${
              activeTab === "basic" ? "text-blue-600 border-b-2" : "text-gray-500"
            }`}
          >
            📝 Basic Info
          </span>
          {hasVariants && isProductSaved && (
            <span
              onClick={() => setActiveTab("combination")}
              className={`pb-1 cursor-pointer ${
                activeTab === "combination" ? "text-blue-600 border-b-2" : "text-gray-500"
              }`}
            >
              🧩 Combination
            </span>
          )}
          <div className="flex-1" />
          <label className="flex items-center gap-2">
            <span>Variants?</span>
            <input
              type="checkbox"
              checked={hasVariants}
              onChange={() => {
                if (!isProductSaved) {
                  alert("Please save basic info first.");
                  return;
                }
                setHasVariants((v) => !v);
                setActiveTab(hasVariants ? "basic" : "combination");
              }}
            />
          </label>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {activeTab === "basic" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-medium">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={product.name}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block font-medium">Sub-Title</label>
                <input
                  type="text"
                  name="subTitle"
                  value={product.subTitle}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block font-medium">Description</label>
                <textarea
                  name="description"
                  value={product.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block font-medium">Price</label>
                  <input
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-medium">Sale Price</label>
                  <input
                    type="number"
                    name="salePrice"
                    value={product.salePrice}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-medium">Stock Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={product.quantity}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block font-medium">Category</label>
                  <select
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                  >
                    <option value="">Select</option>
                    {categories
                      .filter((cat) => cat.published)
                      .map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block font-medium">Subcategory</label>
                  <select
                    name="subcategory"
                    value={product.subcategory}
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                    disabled={subcategories.length === 0}
                  >
                    <option value="">Select</option>
                    {subcategories.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium">Material</label>
                <input
                  type="text"
                  name="materials"
                  value={product.materials}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block font-medium">Artisan Name</label>
                <input
                  type="text"
                  name="artisan"
                  value={product.artisan}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block font-medium">Tags</label>
                <input
                  type="text"
                  name="tag"
                  value={product.tag}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block font-medium">Status</label>
                <select
                  name="status"
                  value={product.status}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
                 <div>
              <label className="flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  checked={product.isFeatured}
                  onChange={(e) =>
                    setProduct((prev) => ({
                      ...prev,
                      isFeatured: e.target.checked,
                    }))
                  }
                />
                Customizable
              </label>
            </div>

              <div>
                <label className="block font-medium">Upload Images</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="w-full"
                />
                <div className="flex gap-2 mt-2 flex-wrap">
                  {imagePreviews.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`preview-${i}`}
                      className="h-20 w-20 object-cover rounded border"
                    />
                  ))}
                </div>
              </div>
            </form>
          )}
          {activeTab === "combination" && hasVariants && (
            <CombinationSection
              initialVariants={product.variants}
              onVariantsChange={handleVariantsUpdate}
              onVariantRightClick={handleVariantRightClick} // Pass the new right-click handler
            />
          )}
        </div>

        {activeTab === "basic" && (
          <div className="p-4 border-t flex justify-end gap-4">
            <button
              className="bg-gray-200 px-4 py-2 rounded"
              onClick={() => navigate("/products")}
            >
              Cancel
            </button>
            <button
              className={`px-4 py-2 rounded text-white ${
                loading ? "bg-gray-400" : "bg-blue-600"
              }`}
              disabled={loading}
              onClick={handleSubmit}
            >
              {productid ? "Update Product" : "Add Product"}
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AddProduct;

import { useState, useEffect, useMemo, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { useProductData } from "../../context/ProductContext";
import { AuthContext } from "../../context/AuthContext";
import { Eye, Edit, Trash2, Plus, UploadCloud, DownloadCloud } from "lucide-react";
import Papa from "papaparse";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { auth } from "../../data/allapi";

export default function Products() {
  const { admintoken } = useContext(AuthContext);
  const navigate = useNavigate();
  const { setEditingProduct, setProducts } = useProductData();

  const [allProducts, setAllProducts] = useState([]);
  const [search, setSearch] = useState("");

  // New state for categories and subcategories
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [subcategories, setSubcategories] = useState([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Fetch products API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_ALL_PRODUCT, {
          headers: { Authorization: `Bearer ${admintoken}` },
        });
        const data = await res.json();
      console.log(data)
        if (data.success) {
          setAllProducts(data.data);
          setProducts(data.data);
        }
      } catch (error) {
        console.error("Fetch Error:", error);
      }
    };
    fetchProducts();
  }, [admintoken, setProducts]);

  // Fetch categories with subcategories API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_ALL_CATEGORY, {
          headers: { Authorization: `Bearer ${admintoken}` },
        });
        const data = await res.json();
        if (data.success) {
          setCategories(data.categories);
        }
      } catch (error) {
        console.error("Fetch Categories Error:", error);
      }
    };
    fetchCategories();
  }, [admintoken]);

  // When selectedCategory changes, update subcategories dropdown accordingly
  useEffect(() => {
    if (selectedCategory) {
      const category = categories.find((c) => c.name === selectedCategory);
      if (category) {
        // Only include published subcategories
        const filteredSubcategories = category.subCategories.filter((sub) => sub.published);
        setSubcategories(filteredSubcategories);
      } else {
        setSubcategories([]);
      }
      setSelectedSubcategory(""); // Reset subcategory when category changes
    } else {
      setSubcategories([]);
      setSelectedSubcategory("");
    }
  }, [selectedCategory, categories]);

  // Filtered products based on search, category, subcategory
  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesSearch =
        p.title?.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.name?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = selectedCategory ? p.category?.name === selectedCategory : true;
      const matchesSubcategory = selectedSubcategory ? p.subCategory?.name === selectedSubcategory : true;

      return matchesSearch && matchesCategory && matchesSubcategory;
    });
  }, [allProducts, search, selectedCategory, selectedSubcategory]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  // Delete product function unchanged
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      const res = await fetch(`${auth.ADMIN_DELETE_PRODUCT}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${admintoken}` },
      });
      const result = await res.json();
      if (result.success) {
        setAllProducts((prev) => prev.filter((prod) => prod._id !== id));
        setProducts((prev) => prev.filter((prod) => prod._id !== id));
      } else {
        alert("Failed to delete product");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // CSV and PDF export + import handlers remain the same (omitted here for brevity)...

  const handleExportCSV = () => {
    const csvData = allProducts.map((p) => ({
      "Product Name": p.title,
      Category: p.category?.name || "-",
      Subcategory: p.subCategory?.name || "-",
      "Price (₹)": p.discountedPrice,
      "Sale Price (₹)": p.price,
      Stock: p.stock,
      Published: p.isFeatured ? "Yes" : "No",
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "products_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Product List", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [["Name", "Category", "Subcategory", "Price", "Sale Price", "Stock", "Published"]],
      body: allProducts.map((p) => [
        p.title,
        p.category?.name || "-",
        p.subCategory?.name || "-",
        p.discountedPrice,
        p.price,
        p.stock,
        p.isFeatured ? "Yes" : "No",
      ]),
      styles: { fontSize: 10 },
    });
    doc.save("products_export.pdf");
  };

  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const imported = results.data.map((row) => ({
          _id: Date.now() + Math.random(),
          title: row["Product Name"],
          category: { name: row["Category"] },
          subCategory: { name: row["Subcategory"] },
          price: parseFloat(row["Sale Price (₹)"]) || 0,
          discountedPrice: parseFloat(row["Price (₹)"]) || 0,
          stock: parseInt(row["Stock"]) || 0,
          isFeatured: row["Published"] === "Yes",
          images: [{ url: "https://via.placeholder.com/80" }],
        }));
        setAllProducts((prev) => [...prev, ...imported]);
        setProducts((prev) => [...prev, ...imported]);
      },
    });
  };

  return (
    <Layout>
      <div className="space-y-6 p-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <h2 className="text-3xl font-bold text-[#0f2c5c]">🛒 Product Manager</h2>
          <div className="flex gap-2">
            <button
              onClick={handleExportCSV}
              className="bg-green-600 text-white w-20 px-3 py-1 rounded hover:bg-green-700"
            >
              <DownloadCloud size={16} /> CSV
            </button>
            <button
              onClick={handleExportPDF}
              className="bg-red-600 text-white w-20 px-3 py-1 rounded hover:bg-red-700"
            >
              <DownloadCloud size={16} /> PDF
            </button>
            <label className="btn-outline cursor-pointer bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
              <UploadCloud size={16} /> Import
              <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
            </label>
            <button
              onClick={() => navigate("/add-product")}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              <Plus size={16} /> Add Product
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="🔍 Search by name or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />

          {/* Category dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Subcategory dropdown */}
          <select
            value={selectedSubcategory}
            onChange={(e) => setSelectedSubcategory(e.target.value)}
            className="input"
            disabled={!selectedCategory || subcategories.length === 0}
          >
            <option value="">All Subcategories</option>
            {subcategories.map((sub) => (
              <option key={sub._id} value={sub.name}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left bg-white rounded-lg shadow-md">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="py-3 px-4">Image</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Sale Price</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Subcategory</th>
                <th className="py-3 px-4">Published</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentProducts.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-6 text-gray-400">
                    No products found.
                  </td>
                </tr>
              ) : (
                currentProducts.map((p) => (
                  <tr key={p._id} className="border-t hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <img
                        src={p.images?.[0]?.url || "https://via.placeholder.com/80"}
                        alt={p.title}
                        className="w-12 h-12 object-cover rounded"
                      />
                    </td>
                    <td className="py-3 px-4 font-medium">{p.title}</td>
                    <td className="py-3 px-4">₹{p.price}</td>
                    <td className="py-3 px-4">₹{p.discountedPrice}</td>
                    <td className={`py-3 px-4 ${p.stock < 5 ? "text-red-600 font-semibold" : ""}`}>{p.stock}</td>
                    <td className="py-3 px-4 capitalize">{p.category?.name || "-"}</td>
                    <td className="py-3 px-4 capitalize">{p.subCategory?.name || "-"}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => navigate(`/products/${p._id}`)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                      >
                        View
                      </button>
                    </td>
                    <td className="py-3 px-4 text-center space-x-3">
                      <button
                        onClick={() => {
                          setEditingProduct(p);
                          navigate(`/add-product/${p._id}`);
                        }}
                      >
                        <Edit size={16} className="inline" />
                      </button>
                      <button onClick={() => deleteProduct(p._id)} className="text-red-600 hover:underline">
                        <Trash2 size={16} className="inline" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center space-x-2 mt-6">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded text-sm ${
                  currentPage === i + 1 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

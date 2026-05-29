import React, { useState, useEffect, useContext } from "react";
import Layout from "../../components/Layout";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const TrendingProducts = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const { admintoken } = useContext(AuthContext);

  // Fetch all products
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await fetch(auth.ADMIN_GET_ALL_PRODUCT, {
          headers: { Authorization: `Bearer ${admintoken}` },
        });
        const json = await res.json();
        if (res.ok && json.success) {
          setAllProducts(json.data);

          // Pre-select trending products if already marked in DB
          const trending = json.data.filter((p) => p.trending);
          setTrendingProducts(trending);
        } else {
          toast.error(json.message || "Failed to fetch products.");
        }
      } catch (err) {
        toast.error("Error fetching products.");
      }
    };
    fetchAll();
  }, [admintoken]);

  const toggleTrending = (product) => {
    const isTrending = trendingProducts.some((p) => p._id === product._id);
    if (isTrending) {
      setTrendingProducts((prev) =>
        prev.filter((p) => p._id !== product._id)
      );
    } else {
      if (trendingProducts.length >= 4) {
        toast.error("Only 4 trending products allowed!");
        return;
      }
      setTrendingProducts((prev) => [...prev, product]);
    }
  };

  const removeTrending = (_id) => {
    setTrendingProducts((prev) => prev.filter((p) => p._id !== _id));
  };

  // ✅ Save trending products to backend
  const handleSave = async () => {
    if (trendingProducts.length === 0) {
      toast.error("Please select at least 1 trending product.");
      return;
    }

    const productIds = trendingProducts.map((p) => p._id);

    try {
      const res = await fetch(auth.ADMIN_SET_TRENDING_PRODUCTS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admintoken}`,
        },
        body: JSON.stringify({ productIds }),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        toast.success("✅ Trending products saved successfully!");
      } else {
        toast.error(json.message || "Failed to save trending products.");
      }
    } catch (error) {
      console.error("Error saving trending products:", error);
      toast.error("Something went wrong while saving.");
    }
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8 p-6 max-w-7xl mx-auto">
        {/* Left: All products */}
        <div className="w-full lg:w-2/3">
          <h2 className="text-2xl font-bold mb-4 text-[#0f2c5c]">
            All Products (Select Trending)
          </h2>
          <div className="h-[600px] overflow-y-auto border rounded p-4 space-y-4 bg-white shadow">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {allProducts.map((product) => {
                const isTrending = trendingProducts.some(
                  (p) => p._id === product._id
                );
                const imgUrl =
                  product.images?.[0]?.url ||
                  "https://via.placeholder.com/200x150?text=No+Image";

                return (
                  <div
                    key={product._id}
                    className="border rounded-lg p-3 shadow-sm hover:shadow transition"
                  >
                    <img
                      src={imgUrl}
                      alt={product.title}
                      className="w-full h-32 object-cover rounded mb-2"
                    />
                    <h4 className="font-semibold text-sm">{product.title}</h4>
                    <p className="text-gray-600 text-xs">₹{product.price}</p>
                    <button
                      onClick={() => toggleTrending(product)}
                      className={`mt-2 w-full text-sm px-3 py-1.5 rounded text-white ${
                        isTrending ? "bg-red-600" : "bg-blue-600"
                      }`}
                    >
                      {isTrending ? "Remove from Trending" : "Mark as Trending"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Trending preview */}
        <div className="w-full lg:w-1/3 space-y-6">
          <h3 className="text-xl font-semibold">🔥 Live Trending Preview</h3>
          <div className="bg-white border rounded p-4 shadow space-y-4 sticky top-20">
            {trendingProducts.length === 0 ? (
              <p className="text-sm text-gray-500 italic">
                No trending products selected.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trendingProducts.map((product) => (
                  <div
                    key={product._id}
                    className="border p-3 rounded shadow relative"
                  >
                    <button
                      onClick={() => removeTrending(product._id)}
                      className="absolute top-1 right-1 text-xs text-red-500 hover:text-red-700"
                    >
                      ❌
                    </button>
                    <img
                      src={
                        product.images?.[0]?.url ||
                        "https://via.placeholder.com/200x150?text=No+Image"
                      }
                      alt={product.title}
                      className="w-full h-24 object-cover rounded mb-2"
                    />
                    <h4 className="text-sm font-semibold">{product.title}</h4>
                    <p className="text-blue-700 text-xs">₹{product.price}</p>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={handleSave}
              className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 rounded"
            >
              💾 Save Trending Products
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TrendingProducts;

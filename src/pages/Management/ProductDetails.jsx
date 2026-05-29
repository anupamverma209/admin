import React, { useEffect, useState } from "react";
import { useParams, useNavigate, NavLink } from "react-router-dom";
import Layout from "../../components/Layout";
import { Image } from "lucide-react";
import { useProductData } from "../../context/ProductContext";
import { auth } from "../../data/allapi";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setEditingProduct } = useProductData();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`${auth.ADMIN_GETSINGLE_PRODUCT}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not Found");
        return res.json();
      })
      .then(({ data }) => setProduct(data))
      .catch((err) => {
        console.warn("Could not fetch from API.", err);
      });
  }, [id]);

  if (!product) return <div className="p-6">Loading...</div>;

  const {
    title,
    sku, // not in root, but inside variants
    status,
    category,
    description,
    price,
    discountedPrice,
    stock,
    images,
    variants,
  } = product;

  const inStock = stock > 0;

  // Prepare variants with needed fields for table
  const variantData = variants?.map((v) => ({
    id: v._id,
    combination: v.attributes
      .map((attr) => `${attr.groupName}: ${attr.value}`)
      .join(", "),
    sku: v.sku,
    barcode: v.barcode || "-", // API didn't show barcode, so fallback
    originalPrice: v.price,
    salePrice: v.discountedPrice,
    quantity: v.stock,
    imageUrl: v.images && v.images.length > 0 ? v.images[0].url : null,
  }));

  const handleEdit = () => {
    setEditingProduct(product);
    navigate("/add-product");
  };

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Product Info */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="flex justify-center items-center">
            <img
              src={images && images.length > 0 ? images[0].url : ""}
              alt={title}
              className="w-64 h-64 object-cover rounded shadow"
            />
          </div>

          <div>
            <div className="mb-2">
              <span className="font-semibold">Status:</span>{" "}
              <span className="text-red-500">{status}</span>
            </div>
            <h2 className="text-2xl font-bold">{title}</h2>
            {/* SKU from first variant if exists */}
            <p className="text-gray-600 mt-2">
              SKU : {variants && variants.length > 0 ? variants[0].sku : "-"}
            </p>

            <div className="mt-4 text-lg">
              <span className="text-green-600 font-semibold">₹{discountedPrice}</span>
              <span className="line-through text-gray-500 ml-2">₹{price}</span>
            </div>

            <div className="mt-1 text-sm text-gray-600">
              <span className="inline-block bg-green-100 text-green-700 rounded px-2 py-0.5">
                {inStock ? "In Stock" : "Out of Stock"}
              </span>
              <span className="ml-2">QUANTITY: {stock}</span>
            </div>

            <p className="mt-4 text-gray-700">{description}</p>
            <p className="mt-2">
              <span className="font-semibold">Category:</span> {category?.name || "-"}
            </p>

            <div className="mt-4">
  <NavLink
    to={`/add-product/${id}`}
    onClick={handleEdit}
    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded inline-block"
  >
    Edit Product
  </NavLink>
</div>

          </div>
        </div>

        {/* Variant Table */}
        {variantData && variantData.length > 0 && (
          <div className="mt-10">
            <h3 className="text-lg font-semibold mb-4">Product Variant List</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 border">SR</th>
                    <th className="p-2 border">Image</th>
                    <th className="p-2 border">Combination</th>
                    <th className="p-2 border">SKU</th>
                    <th className="p-2 border">BARCODE</th>
                    <th className="p-2 border">ORIGINAL PRICE</th>
                    <th className="p-2 border">SALE PRICE</th>
                    <th className="p-2 border">QUANTITY</th>
                  </tr>
                </thead>
                <tbody>
                  {variantData.map((v, index) => (
                    <tr key={v.id} className="border-t hover:bg-gray-50">
                      <td className="p-2 border text-center">{index + 1}</td>
                      <td className="p-2 border text-center">
                        {v.imageUrl ? (
                          <img
                            src={v.imageUrl}
                            alt="variant"
                            className="mx-auto h-8 w-8 object-cover rounded"
                          />
                        ) : (
                          <Image className="mx-auto text-gray-400" size={20} />
                        )}
                      </td>
                      <td className="p-2 border">{v.combination}</td>
                      <td className="p-2 border">{v.sku}</td>
                      <td className="p-2 border">{v.barcode}</td>
                      <td className="p-2 border">₹{v.originalPrice}</td>
                      <td className="p-2 border">₹{v.salePrice}</td>
                      <td className="p-2 border">{v.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetails;

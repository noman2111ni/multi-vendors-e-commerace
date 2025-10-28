import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "@/store/Slices/productSlice";
import { ArrowLeft, Star } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProduct: product, loading, error } = useSelector(
    (state) => state.product
  );
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (id) dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (product) setMainImage(product.mainImage || "https://picsum.photos/500");
  }, [product]);

  if (loading)
    return <div className="text-center py-20 text-gray-600">Loading...</div>;
  if (error)
    return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!product)
    return <div className="text-center py-20 text-gray-600">Product not found.</div>;

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* 🔙 Back Button */}
      <div
        className="flex items-center gap-2  cursor-pointer mb-6 transition"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={22} />
        <span className="font-medium text-base sm:text-lg">Back to Products</span>
      </div>

      {/* 🧩 Main Container */}
      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-xl shadow-md p-4 sm:p-6 transition-all duration-300">
        {/* 📸 Left: Image Section */}
        <div className="flex flex-col items-center md:w-1/2">
          <div className="relative w-full">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-[300px] sm:h-[400px] object-contain rounded-lg border border-gray-200"
            />

            {/* Status + Stock */}
            {product.stock < 5 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-lg shadow">
                Low Stock
              </span>
            )}
            <span
              className={`absolute top-4 right-4 px-3 py-1 rounded-lg text-xs font-semibold ${
                product.status === "Active"
                  ? "bg-green-500 text-white"
                  : "bg-gray-400 text-white"
              }`}
            >
              {product.status}
            </span>
          </div>

          {/* 🖼️ Thumbnails */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {[product.mainImage, ...(product.images || [])].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                  mainImage === img ? "border-blue-500" : "border-gray-200"
                } hover:border-blue-400 transition`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* 📄 Right: Product Info */}
        <div className="flex-1 flex flex-col  gap-5">
          {/* Title + Rating */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              {product.name}
            </h1>

            {/* Rating Section */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < 4 ? "currentColor" : "none"} // 4-star filled
                  />
                ))}
              </div>
              <span className="text-gray-500 text-sm">(123 reviews)</span>
            </div>
          </div>

          {/* 💰 Price + Stock */}
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-gray-900">
              ${product.price}
            </div>
            <div className="text-gray-600 mt-1">
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium">
                  In Stock: {product.stock}
                </span>
              ) : (
                <span className="text-red-600 font-medium">Out of Stock</span>
              )}
            </div>
          </div>

          {/* 🛒 Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg transition">
              Buy Now
            </Button>
            <Button
              variant="outline"
              className="border border-gray-400 text-gray-700 hover:bg-gray-100 px-6 py-3 rounded-lg"
            >
              Add to Cart
            </Button>
          </div>

          {/* 📋 Product Details */}
          <div className="mt-4 text-gray-700 space-y-1 text-sm sm:text-base">
            <p>
              <span className="font-semibold">SKU:</span> {product.sku}
            </p>
            <p>
              <span className="font-semibold">Category:</span>{" "}
              {product.category || "Uncategorized"}
            </p>
            <p>
              <span className="font-semibold">Status:</span> {product.status}
            </p>
            <p className="pt-2 border-t text-gray-600">
              {product.description || "No description available."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

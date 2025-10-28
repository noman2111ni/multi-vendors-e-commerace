import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, updateProduct } from "@/store/Slices/productSlice";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Match slice key
  const { currentProduct, loading } = useSelector((state) => state.product);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    mainImage: "",
    images: [""],
  });

  // ✅ Fetch product when page loads
  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [id, dispatch]);

  // ✅ Fill form automatically after fetch
  useEffect(() => {
    if (currentProduct) {
      setFormData({
        name: currentProduct.name || "",
        sku: currentProduct.sku || "",
        category: currentProduct.category || "",
        price: currentProduct.price || "",
        stock: currentProduct.stock || "",
        description: currentProduct.description || "",
        mainImage: currentProduct.mainImage || "",
        images:
          currentProduct.images && currentProduct.images.length > 0
            ? currentProduct.images
            : [""],
      });
    }
  }, [currentProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  const addMoreImage = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ""] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateProduct({ id, productData: formData }));
    console.log("✅ Product Updated:", formData);
    navigate("/vendor/products");
  };

  const handleCancel = () => {
    navigate("/vendor/products");
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-600">
        Loading product details...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Card className="p-6 shadow-lg rounded-2xl relative">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Update Product
        </h2>
        <X
          onClick={handleCancel}
          className="absolute top-4 right-4 text-gray-500 cursor-pointer"
        />

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Product Name */}
          <div>
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full mt-2"
            />
          </div>

          {/* SKU */}
          <div>
            <Label htmlFor="sku">SKU</Label>
            <Input
              id="sku"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              required
              className="w-full mt-2"
            />
          </div>

          {/* Category */}
          <div>
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full mt-2"
            />
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full mt-2"
              />
            </div>

            <div>
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                required
                className="w-full mt-2"
              />
            </div>
          </div>

          {/* Main Image */}
          <div>
            <Label htmlFor="mainImage">Main Image URL</Label>
            <Input
              id="mainImage"
              name="mainImage"
              value={formData.mainImage}
              onChange={handleChange}
              required
              className="w-full mt-2"
            />
          </div>

          {/* Additional Images */}
          <div>
            <Label>Additional Images</Label>
            {formData.images.map((img, index) => (
              <div key={index} className="flex gap-2 mt-2">
                <Input
                  value={img}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  placeholder={`Image ${index + 1} URL`}
                />
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addMoreImage}
              className="mt-3"
            >
              + Add More Images
            </Button>
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full mt-2"
            />
          </div>

          {/* Submit */}
          <div className="text-center">
            <Button type="submit" className="px-6 py-3">
              Update Product
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default UpdateProduct;

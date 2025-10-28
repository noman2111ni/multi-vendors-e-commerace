import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { createProduct, fetchProducts } from "@/store/Slices/productSlice";

const AddProducts = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        category: "",
        price: "",
        stock: "",
        description: "",
        mainImage: "",
        images: [""], // 🔹 multiple image URLs array
    });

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

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(createProduct(formData));

        console.log("Product Added:", formData);
        navigate("/vendor/products");
        dispatch(fetchProducts());

        // ✅ yahan API call karni hai: dispatch(addProduct(formData))
    };

    const handleCancel = () => {
        navigate("/vendor/products");
    }
    return (
        <div className="p-6 max-w-3xl mx-auto">
            <Card className="p-6 shadow-lg rounded-2xl relative">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
                    Add New Product
                </h2>
                <X onClick={handleCancel} className="absolute top-4 right-4 text-gray-500 cursor-pointer" />

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Product Name */}
                    <div>
                        <Label htmlFor="name">Product Name</Label>
                        <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter product name"
                            required
                            className={"w-full mt-2"}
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
                            placeholder="Enter product SKU"
                            required

                            className={"w-full mt-2"}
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
                            placeholder="e.g., Speakers, Amplifiers"
                            required
                            className={"w-full mt-2"}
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
                                placeholder="Enter price"
                                required
                                className={"w-full mt-2"}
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
                                placeholder="Enter stock quantity"
                                required
                                className={"w-full mt-2"}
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
                            placeholder="Paste main image URL"
                            required
                            className={"w-full mt-2"}
                        />
                    </div>

                    {/* 🔹 Multiple Image Links */}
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
                            placeholder="Enter detailed product description"
                            rows={4}
                            required
                            className={"w-full mt-2"}
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="text-center">
                        <Button
                            type="submit"
                            className=" text-white px-6 py-3 rounded-lg"
                        >
                            Add Product
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default AddProducts;

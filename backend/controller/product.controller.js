const Product = require("../models/productModel");

// ==========================
// ✅ Add Product (Vendor Only)
// ==========================
exports.addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      stock,
      category,
      mainImage,
      images,
      discount,
      sku,
      tags,
      status,
    } = req.body;

    const product = await Product.create({
      vendor: req.user._id, // Vendor linked to logged-in user
      name,
      description,
      price,
      stock,
      category,
      mainImage,
      images,
      discount,
      sku,
      tags,
      status,
    });

    res.status(201).json({ message: "Product added successfully", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ Update Product
// ==========================
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    // Check if logged-in vendor owns the product
    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updates = [
      "name",
      "description",
      "price",
      "stock",
      "category",
      "mainImage",
      "images",
      "discount",
      "sku",
      "tags",
      "status",
    ];

    updates.forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });

    await product.save();
    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ Delete Product (Vendor Only)
// ==========================
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await product.deleteOne();
    res.status(200).json({ message: "Product removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ Get All Products (Merged)
// ==========================
// Vendor → apne products
// Customer / Visitor → sab products
exports.getProducts = async (req, res) => {
  try {
    let products;

    if (req.user && req.user.role === "vendor") {
      // Vendor logged in → show vendor's own products
      products = await Product.find({ vendor: req.user._id }).populate(
        "vendor",
        "name email"
      );
    } else {
      // Customer or Guest → show all products
      products = await Product.find().populate("vendor", "name email");
    }

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ Get Single Product (Public)
// ==========================
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "vendor",
      "name email"
    );

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================
// ✅ Restock Product (Vendor Only)
// ==========================
exports.restockProduct = async (req, res) => {
  try {
    const { quantity } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    product.stock += Number(quantity);
    await product.save();

    res.json({ message: "Product restocked successfully", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

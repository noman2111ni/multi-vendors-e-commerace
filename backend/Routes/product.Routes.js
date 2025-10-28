const express = require("express");
const router = express.Router();
const {
  protect,
  authorize,
  optionalAuth,
} = require("../middleware/auth.Middleware");

const {
  addProduct,
  updateProduct,
  deleteProduct,
  getProducts,
  getProduct,
  restockProduct,
} = require("../controller/product.controller");

// ==========================
// ✅ Get All Products (Merged)
// - Vendor → apne products
// - Customer / Visitor → sab products
// ==========================
router.get("/", optionalAuth, getProducts);

// ✅ Get Single Product (Public)
router.get("/:id", optionalAuth, getProduct);

// ==========================
// 🔒 Vendor Protected Routes
// ==========================

// Add new product
router.post("/", protect, authorize("vendor"), addProduct);

// Update existing product
router.put("/:id", protect, authorize("vendor"), updateProduct);

// Restock product (if needed)
router.put("/:id/restock", protect, authorize("vendor"), restockProduct);

// Delete product
router.delete("/:id", protect, authorize("vendor"), deleteProduct);

module.exports = router;

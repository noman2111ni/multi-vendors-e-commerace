const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth.Middleware");
const {
  placeOrder,
  getMyOrders,
  getVendorOrders,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../controller/order.controller");

// ----------------------
// 🛒 CUSTOMER ROUTES
// ----------------------
router.post("/place", protect, authorize("customer"), placeOrder);
router.get("/my-orders", protect, authorize("customer"), getMyOrders);

// ----------------------
// 🧑‍💼 VENDOR ROUTES
// ----------------------
router.get("/vendor/orders", protect, authorize("vendor"), getVendorOrders);
router.put(
  "/vendor/order/:id/status",
  protect,
  authorize("vendor"),
  updateOrderStatus
);

// ----------------------
// 👑 ADMIN ROUTES
// ----------------------
router.get("/admin/orders", protect, authorize("admin"), getAllOrders);
router.put(
  "/admin/order/:id/status",
  protect,
  authorize("admin"),
  updateOrderStatus
);
router.delete("/admin/order/:id", protect, authorize("admin"), deleteOrder);

module.exports = router;

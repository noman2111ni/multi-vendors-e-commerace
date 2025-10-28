const express = require("express");
const { protect, authorize } = require("../middleware/auth.Middleware");
const {
  addToCart,
  updateCartItem,
  removeFromCart,
  getCart,
} = require("../controller/cart.controller");

const router = express.Router();

router.post("/add", protect, authorize("customer"), addToCart);
router.put("/update/:id", protect, authorize("customer"), updateCartItem);
router.delete("/remove/:id", protect, authorize("customer"), removeFromCart);
router.get("/", protect, authorize("customer"), getCart);

module.exports = router;

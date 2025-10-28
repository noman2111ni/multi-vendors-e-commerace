const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getMe,
  updateProfile,
} = require("../controller/auth.controller");
const upload = require("../Middleware/upload"); // multer middleware
const { protect } = require("../middleware/auth.Middleware");

// Register (with profile image)
router.post("/register", upload.single("profileImage"), register);

// Login
router.post("/login", login);

// Get Current User
router.get("/me", protect, getMe);

router.put(
  "/:id/update",
  protect,
  upload.single("profileImage"),
  updateProfile
);

module.exports = router;

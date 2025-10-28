const express = require("express");
const router = express.Router();
const User = require("../models/user.models");
const { protect } = require("../middleware/auth.Middleware");

// ✅ Get all vendors (admin only)
router.get("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can view vendors" });
    }

    const vendors = await User.find({ role: "vendor" }).select("-password");
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Approve vendor (admin only)
router.patch("/:id/approve", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Only admin can approve vendors" });
    }

    const updatedVendor = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );

    if (!updatedVendor)
      return res.status(404).json({ message: "Vendor not found" });

    res.json(updatedVendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// ✅ Reject vendor (admin only)
router.patch("/:id/reject", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can reject vendors" });
    }

    const updatedVendor = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: false },
      { new: true }
    );

    if (!updatedVendor)
      return res.status(404).json({ message: "Vendor not found" });

    res.json(updatedVendor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// delete vendor (admin only)
router.delete("/:id", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete vendors" });
    }

    const deletedVendor = await User.findByIdAndDelete(req.params.id);

    if (!deletedVendor)
      return res.status(404).json({ message: "Vendor not found" });

    return res.json({
      message: "Vendor deleted successfully",
      vendor: deletedVendor,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;

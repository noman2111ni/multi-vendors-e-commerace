const User = require("../models/user.models");
const jwt = require("jsonwebtoken");

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d", // token valid for 7 days
  });
};
// Register User
// 📌 Register Controller

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // ✅ Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    // ✅ Profile Image
    const profileImage = req.file ? `/uploads/${req.file.filename}` : undefined;

    // ✅ Create User
    const user = await User.create({
      name,
      email,
      password,
      role,
      profileImage,
    });

    // 📨 Notification only for vendor signup
    if (user.role === "vendor") {
      await Notification.create({
        title: "New Vendor Registration",
        message: `${user.name} has registered as a vendor. Please review and approve or reject.`,
        type: "vendor_signup",
        vendorId: user._id,
      });
    }

    // ✅ Return response
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage,
      isApproved: user.isApproved,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    if (user.role === "vendor" && !user.isApproved) {
      return res.status(403).json({ message: "Vendor not approved yet" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage, // 👈 return profile image here
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Update Profile
exports.updateProfile = async (req, res) => {
  try {
    // 🧠 Find user from token (protect middleware sets req.user)
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🧩 Update name/email if sent in body
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    // 🔑 Update password if user provided new one
    if (req.body.password) {
      user.password = req.body.password; // hashed by pre-save hook
    }

    // 🖼️ Handle profile image update
    if (req.file) {
      user.profileImage = `/uploads/${req.file.filename}`;
    }

    // 💾 Save user
    await user.save();

    // 🎯 Send updated data + new token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage,
      isApproved: user.isApproved,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get Current User
exports.getMe = async (req, res) => {
  res.json(req.user);
};

// logout
exports.logout = async (req, res) => {
  res.cookie("token", "none", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });
  res.status(200).json({ success: true, data: {} });
};

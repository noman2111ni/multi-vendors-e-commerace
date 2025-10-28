// models/notification.model.js
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ["vendor_signup", "order_placed", "vendor_approved", "vendor_rejected"], required: true },
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);

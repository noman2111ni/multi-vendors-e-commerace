const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Vendor user
      required: true,
    },
    orderIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
      },
    ],
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "rejected"],
      default: "pending",
    },
    paymentMethod: {
      type: String,
      enum: ["bank_transfer", "paypal", "manual"],
      default: "bank_transfer",
    },
    transactionId: {
      type: String, // Optional for manual / bank / PayPal reference
    },
    remarks: {
      type: String, // Optional notes
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);

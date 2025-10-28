const Order = require("../models/orderModel");
const Cart = require("../models/cartModel");
const Payment = require("../models/paymentModel");

// ----------------------
// 1️⃣ Place Order (Customer)
// ----------------------
exports.placeOrder = async (req, res) => {
  try {
    const { customerDetails } = req.body;

    const cart = await Cart.findOne({ customer: req.user._id }).populate(
      "items.product"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    // ✅ Check product stock
    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Product "${item.product.name}" is out of stock.`,
        });
      }
    }

    // ✅ Calculate total amount
    const totalAmount = cart.items.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );

    // ✅ Create order
    const order = await Order.create({
      customer: req.user._id,
      customerDetails,
      items: cart.items,
      totalAmount,
      status: "Pending",
    });

    // ✅ Reduce stock
    for (const item of cart.items) {
      item.product.stock -= item.quantity;
      await item.product.save();
    }

    // ✅ Clear cart
    cart.items = [];
    await cart.save();

    // ✅ Return one clean response
    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      orderId: order._id,
      totalAmount,
      customerDetails: order.customerDetails,
    });
  } catch (error) {
    console.error("Order placement error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while placing order.",
    });
  }
};

// ----------------------
// 2️⃣ Get My Orders (Customer)
// ----------------------
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).populate(
      "items.product"
    );
    res.json(orders);
  } catch (error) {
    console.error("Get My Orders Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ----------------------
// 3️⃣ Get Vendor Orders (with Pagination)
// ----------------------
exports.getVendorOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const orders = await Order.find()
      .populate("items.product")
      .populate("customer", "name email");

    const vendorOrders = orders
      .map((order) => {
        const vendorItems = order.items.filter(
          (item) => item.product.vendor.toString() === req.user._id.toString()
        );
        return { ...order.toObject(), items: vendorItems };
      })
      .filter((order) => order.items.length > 0);

    const paginatedOrders = vendorOrders.slice(skip, skip + limit);

    res.json({
      page,
      limit,
      totalOrders: vendorOrders.length,
      orders: paginatedOrders,
    });
  } catch (error) {
    console.error("Get Vendor Orders Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ----------------------
// 4️⃣ Delete Order
// ----------------------
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid order ID" });
    }

    const order = await Order.findByIdAndDelete(id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully", order });
  } catch (error) {
    console.error("Delete Order Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ----------------------
// 5️⃣ Get All Orders (Admin with Pagination)
// ----------------------
exports.getAllOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const orders = await Order.find()
      .populate("items.product")
      .populate("customer", "name email");

    const paginatedOrders = orders.slice(skip, skip + limit);

    res.json({
      page,
      limit,
      totalOrders: orders.length,
      orders: paginatedOrders,
    });
  } catch (error) {
    console.error("Get All Orders Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ----------------------
// 6️⃣ Update Order Status (Vendor/Admin)
// ----------------------
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id).populate("items.product");

    if (!order) return res.status(404).json({ message: "Order not found" });

    // Vendor can only update their items
    if (req.user.role === "vendor") {
      let updated = false;

      order.items.forEach((item) => {
        if (item.product.vendor.toString() === req.user._id.toString()) {
          item.status = status;
          updated = true;
        }
      });

      if (!updated) {
        return res
          .status(403)
          .json({ message: "Not authorized to update this order" });
      }
    } else if (req.user.role === "admin") {
      // Admin can update full order
      order.status = status;
      if (status === "Delivered") {
        order.items.forEach((item) => (item.status = "Delivered"));
      }
    }

    // ✅ Skip validation to prevent customerDetails errors
    await order.save({ validateBeforeSave: false });

    // Payment creation for delivered orders
    if (status === "Delivered") {
      const vendorGroups = {};

      order.items.forEach((item) => {
        const vendorId = item.product.vendor.toString();
        if (!vendorGroups[vendorId]) vendorGroups[vendorId] = [];
        vendorGroups[vendorId].push(item);
      });

      for (const vendorId in vendorGroups) {
        const totalAmount = vendorGroups[vendorId].reduce(
          (acc, item) => acc + item.product.price * item.quantity,
          0
        );

        // ✅ Prevent duplicate payment for same order
        const existingPayment = await Payment.findOne({
          vendor: vendorId,
          orderIds: order._id,
        });

        if (!existingPayment) {
          await Payment.create({
            vendor: vendorId,
            amount: totalAmount,
            status: "Pending",
            orderIds: [order._id],
          });
        }
      }
    }

    res.json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Update Order Status Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

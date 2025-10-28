const Cart = require("../models/cartModel");

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ customer: req.user._id });
    if (!cart) {
      cart = new Cart({ customer: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      (i) => i.product.toString() === productId
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update cart item
exports.updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ customer: req.user._id });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find(
      (it) => it.product.toString() === req.params.id
    );
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = quantity;
    await cart.save();

    res.json({ message: "Cart updated", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// exports.increaseQuantity = async (req, res) => {
//   try {
//     const cart = await Cart.findOne({ customer: req.user._id });
//     if (!cart) return res.status(404).json({ message: "Cart not found" });

//     const item = cart.items.find((i) => i._id.toString() === req.params.id);
//     if (!item) return res.status(404).json({ message: "Item not found" });

//     item.quantity += 1;

//     await cart.save();

//     res.status(200).json({ message: "Quantity increased", cart });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ customer: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // Check by cartItemId OR productId
    cart.items = cart.items.filter(
      (i) =>
        i._id.toString() !== req.params.id &&
        i.product.toString() !== req.params.id
    );

    await cart.save();

    res.status(200).json({ message: "Item removed from cart", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ customer: req.user._id }).populate(
      "items.product"
    );
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// increase quantity

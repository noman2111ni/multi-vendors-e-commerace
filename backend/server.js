const express = require("express");
const connectDB = require("./config/db");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./Routes/auth.Routes");
const productRoutes = require("./Routes/product.Routes");
const cartRoutes = require("./Routes/cart.Routes");
const orderRoutes = require("./Routes/order.Routes");
const vendorRoutes = require("./Routes/vendor.routes");
const customerRoutes = require("./Routes/cutsomer.Routes");
const notificationRoutes = require("./Routes/notification.routes");
const path = require("path");
dotenv.config();
connectDB();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    credentials: true, // if you use cookies
  })
);
app.use("/api/auth", authRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/notifications", notificationRoutes);
app.get("/", (req, res) => {
  res.send("Hello World!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

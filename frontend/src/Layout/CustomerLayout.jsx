import React from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import Navbar from "@/page/customer/Navbar";
import HomePage from "@/page/customer/HomePage";
import Product from "@/page/customer/Product";
import ProductDetail from "@/page/vendors/ProductDetail";
import ProtectedRoutes from "@/Routes/ProtectedRoutes-Copy20251004182725";
import CartPage from "@/page/customer/CartPage";
import Profile from "@/page/customer/Profile";
import UpdateImages from "@/page/customer/UpdateImages";
import CheckoutForm from "@/page/customer/CheckoutForm";
import CustomerOrder from "@/page/customer/CustomerOrders";

const CustomerLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="">
        <Routes>
          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="home" replace />} />

          {/* Public Routes */}
          <Route path="/home" element={<HomePage />} >
            <Route path="profile" element={<Profile />} />
            <Route path="update" element={<UpdateImages />} />
          </Route>
          {/* Product List and Detail */}
          <Route path="product" element={<Outlet />}>
            <Route index element={<Product />} />
            <Route path=":id" element={<ProductDetail />} />
          </Route>

          {/* Protected Routes (for customers only) */}
          <Route element={<ProtectedRoutes allowedRoles={["customer"]} />}>
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutForm />} />
            <Route path="orders" element={<CustomerOrder />} />
          </Route>

          {/* Catch All - 404 Page */}
          <Route path="*" element={<div className="text-center text-red-600 text-lg py-10">404 | Page Not Found</div>} />
        </Routes>

      </div>
    </div>
  );
};

export default CustomerLayout;

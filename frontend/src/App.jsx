import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./page/auth/Login";
import Signup from "./page/auth/Signup";
import AdminLayout from "./Layout/AdminLayout";
import VendorsLayout from "./Layout/VendorsLayout";
import CustomerLayout from "./Layout/CustomerLayout";
import ProtectedRoutes from "./Routes/ProtectedRoutes-Copy20251004182725";

const App = () => {
  return (
    <>
      <Routes>
        {/* 🏠 Customer Public Routes */}
        <Route path="/*" element={<CustomerLayout />} />

        {/* 🔒 Admin Protected Routes */}
        <Route element={<ProtectedRoutes allowedRoles={["admin"]} />}>
          <Route path="/admin/*" element={<AdminLayout />} />
        </Route>

        {/* 🛍 Vendor Protected Routes */}
        <Route element={<ProtectedRoutes allowedRoles={["vendor"]} />}>
          <Route path="/vendor/*" element={<VendorsLayout />} />
        </Route>

        {/* 🔐 Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
};

export default App;

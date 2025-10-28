import React from 'react'
import AdminSidebar from '../components/admin/AdminSidebar'
import { Outlet, Route, Routes } from 'react-router-dom'
import Dashboard from '@/page/admin/Dashboard'
import Vendors from '@/page/admin/Vendors'
import Customers from '@/page/admin/Customers'
import Products from '@/page/admin/Products'
import Orders from '@/page/admin/AdminOrders'
import Navbar from '@/components/Navbar'
import Profile from '@/page/admin/Profile'
import ProductDetail from '@/page/vendors/ProductDetail'
import Product from '@/page/customer/Product'

const AdminLayout = () => {
    return (
        <>
            <div className="flex min-h-screen">
                <AdminSidebar />
                <div className="flex-1 ">
                    <Navbar />
                    <Routes>
                        <Route path="/*" element={<Dashboard />} />
                        <Route path="vendors" element={<Vendors />} />
                        <Route path='customers' element={<Customers />} />
                        <Route path="products" element={<Outlet />}>
                            <Route index element={<Product />} />
                            <Route path=":id" element={<ProductDetail />} />
                        </Route>
                        <Route path='orders' element={<Orders />} />
                        <Route path='profile' element={<Profile />} />
                    </Routes>
                </div>

            </div>
        </>
    )
}

export default AdminLayout
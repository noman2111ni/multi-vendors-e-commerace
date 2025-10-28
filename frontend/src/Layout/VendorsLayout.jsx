import Navbar from '@/components/Navbar'
import ProductDetail from '@/page/vendors/ProductDetail'
import VendorSidebar from '@/components/vendors/VendorSidebar'
import Profile from '@/page/admin/Profile'
import AddProducts from '@/page/vendors/AddProducts'
import Dashboard from '@/page/vendors/Dashboard'
import ProductVendor from '@/page/vendors/ProductVendor'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import UpdateProduct from '@/page/vendors/UpdateProduct'
import Restock from '@/page/vendors/Restock'
import Orders from '@/page/vendors/VendorsOrders'

const VendorsLayout = () => {
  return (
    <>
      <div className="flex min-h-screen">
        <VendorSidebar />
        <div className="flex-1 ">
          <Navbar />
          <Routes>
            <Route path="/*" element={<Dashboard />} />
            <Route path="products" element={<ProductVendor />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path='add-products' element={<AddProducts />} />
            <Route path='update/:id' element={<UpdateProduct />} />
            <Route path="restock/:id" element={<Restock />} />
            <Route path='orders' element={<Orders />} />
            <Route path="profile" element={<Profile />} />
          </Routes>

        </div>

      </div>
    </>
  )
}

export default VendorsLayout
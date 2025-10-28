import { Card } from '@/components/ui/card'
import { fetchCustomer } from '@/store/Slices/customerSlice';
import { fetchProducts } from '@/store/Slices/productSlice';
import { fetchVendors } from '@/store/Slices/vendorSlice';
import { User2, ShoppingCart, UsersRound, UserRoundPlus } from 'lucide-react'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const CardPage = () => {
  const dispatch = useDispatch()
  const { vendors = [] } = useSelector((state) => state.vendor);
  const { customers = [] } = useSelector((state) => state.customer);
  const { products = [] } = useSelector((state) => state.product);


  useEffect(() => {
    dispatch(fetchVendors())
    dispatch(fetchCustomer())
    dispatch(fetchProducts())

  }, [dispatch])

  return (
    <>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>

        {/* Total Orders */}
        <Card className="bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
          <div className="bg-blue-100 text-blue-600 rounded-full p-4  flex items-center justify-center">
            <UsersRound size={28} />
          </div>
          <h2 className="text-md font-semibold text-gray-700 ">Total Vendors</h2>
          <p className="text-3xl font-bold text-gray-900">
            {vendors.length}
          </p>
        </Card>

        {/* Total Customers */}
        <Card className="bg-white shadow-lg rounded-2xl  flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
          <div className="bg-green-100 text-green-600 rounded-full p-4  flex items-center justify-center">
            <UserRoundPlus size={28} />

          </div>
          <h2 className="text-md font-semibold text-gray-700">Total Customers</h2>
          <p className="text-3xl font-bold text-gray-900">
            {
              customers?.length || 0
            }
          </p>
        </Card>

        {/* Total Revenue */}
        <Card className="bg-white shadow-lg rounded-2xl  flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
          <div className="bg-yellow-100 text-yellow-600 rounded-full p-4 flex items-center justify-center">
            <ShoppingCart size={28} />
          </div>
          <h2 className="text-md font-semibold text-gray-700 ">Total Products</h2>
          <p className="text-3xl font-bold text-gray-900">
            {products?.length || 0}
          </p>
        </Card>


      </div>
      {/* <div className='grid grid-cols-2 gap-4 mt-4 '>
         <Card className="bg-white shadow-lg rounded-2xl  flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
          <div className="bg-yellow-100 text-yellow-600 rounded-full p-4 flex items-center justify-center">
            <DollarSign size={28} />
          </div>
          <h2 className="text-md font-semibold text-gray-700 ">Total Orders</h2>
          <p className="text-3xl font-bold text-gray-900">$12,500</p>
        </Card>
        <Card className="bg-white shadow-lg rounded-2xl  flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
          <div className="bg-yellow-100 text-yellow-600 rounded-full p-4 flex items-center justify-center">
            <DollarSign size={28} />
          </div>
          <h2 className="text-md font-semibold text-gray-700 ">Total Orders</h2>
          <p className="text-3xl font-bold text-gray-900">$12,500</p>
        </Card>
      </div> */}
    </>
  )
}

export default CardPage

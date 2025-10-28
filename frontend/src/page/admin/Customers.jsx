/* eslint-disable no-unused-vars */
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteCustomer, fetchCustomer } from "@/store/Slices/customerSlice";
import { EllipsisVertical, Trash2, Eye } from "lucide-react";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";

const Customers = () => {
  const dispatch = useDispatch();
  const { customers } = useSelector((state) => state.customer);

  useEffect(() => {
    dispatch(fetchCustomer());
  }, [dispatch]);

  // ✅ Updated: Delete without reload
  const handleDelete = async (id) => {
    await dispatch(deleteCustomer(id));
    // Delete hone ke turant baad UI ko update karne ke liye manually state se hata dete hain
    dispatch(fetchCustomer());
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-semibold mb-8 text-gray-800"
      >
        👥 Customers{" "}
        <span className="text-gray-500 text-lg">({customers.length})</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="overflow-x-auto bg-white shadow-lg rounded-2xl border border-gray-100"
      >
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold tracking-wider">
            <tr>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {customers.length > 0 ? (
              customers.map((customer, index) => (
                <motion.tr
                  key={customer._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 transition-all duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={
                        customer.profileImage
                          ? `http://localhost:5000${customer.profileImage}`
                          : "/default-avatar.png"
                      }
                      alt={customer.name || "Customer"}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-sm"
                    />
                  </td>

                  <td className="px-6 py-4 text-gray-800 font-medium">
                    {customer.name}
                  </td>

                  <td className="px-6 py-4 text-gray-600">{customer.email}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${customer.role === "admin"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                        }`}
                    >
                      {customer.role}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-2 rounded-full hover:bg-gray-100 transition">
                          <EllipsisVertical className="w-5 h-5 text-gray-500" />
                        </button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent className="bg-white shadow-xl rounded-lg border border-gray-100 w-32">
                        <DropdownMenuItem className="flex items-center gap-2 hover:bg-gray-50 text-blue-600 cursor-pointer">
                          <Eye className="w-4 h-4" /> View
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => handleDelete(customer._id)}
                          className="flex items-center gap-2 hover:bg-gray-50 text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-gray-400 italic"
                >
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default Customers;

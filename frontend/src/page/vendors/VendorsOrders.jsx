import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  getAllOrders,
  updateOrderStatus,
  clearMessages,
} from "@/store/Slices/orderSlice";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const VendorsOrders = () => {
  const dispatch = useDispatch();
  const { orders = [], loading, successMessage, errorMessage } = useSelector(
    (state) => state.orders || {}
  );
  const { user } = useSelector((state) => state.auth || {});

  // ✅ Fetch orders
  useEffect(() => {
    if (user?.token && user?.role === "vendor") {
      dispatch(getAllOrders({ token: user.token, role: "vendor" }));
    }
  }, [user, dispatch]);

  // ✅ Toast Notifications
  useEffect(() => {
    if (successMessage) toast.success(successMessage);
    if (errorMessage) toast.error(errorMessage);
    dispatch(clearMessages());
  }, [successMessage, errorMessage, dispatch]);

  // ✅ Update Status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await dispatch(
        updateOrderStatus({
          orderId,
          status: newStatus,
          token: user.token,
          role: user.role,
        })
      ).unwrap();
    } catch (error) {
      toast.error("Failed to update order status!", error);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🧾 Vendor Orders</h2>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500 text-lg animate-pulse">Loading orders...</p>
          </div>
        ) : orders.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order, index) => (
              <motion.div
                key={order._id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="shadow-md hover:shadow-lg transition-all bg-white rounded-2xl border border-gray-200">
                  <CardHeader className="flex justify-between items-center">
                    <CardTitle className="text-gray-800 text-lg">
                      Order #{order._id?.slice(-6)}
                    </CardTitle>

                    {/* 🔄 Editable Status Dropdown */}
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="border text-sm rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-400 outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </CardHeader>

                  <CardContent className="space-y-3 text-sm text-gray-700">
                    <Separator />

                    <p>
                      <span className="font-semibold text-gray-900">Product:</span>{" "}
                      {order.items?.[0]?.product?.name || "N/A"}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-900">Quantity:</span>{" "}
                      {order.items?.[0]?.quantity || "—"}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-900">Customer:</span>{" "}
                      {order.customerDetails?.fullName ||
                        order.customer?.name ||
                        "N/A"}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-900">Date:</span>{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No orders found 🛒</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorsOrders;

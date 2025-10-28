import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  clearMessages,
} from "@/store/Slices/orderSlice";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Trash2 } from "lucide-react";

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { orders = [], loading, successMessage, errorMessage } = useSelector(
    (state) => state.orders || {}
  );
  const { user } = useSelector((state) => state.auth || {});

  // ✅ Fetch All Orders (Admin)
  useEffect(() => {
    if (user?.token && user?.role === "admin") {
      dispatch(getAllOrders({ token: user.token, role: "admin" }));
    }
  }, [user, dispatch]);

  // ✅ Toast Notifications
  useEffect(() => {
    if (successMessage) toast.success(successMessage);
    if (errorMessage) toast.error(errorMessage);
    dispatch(clearMessages());
  }, [successMessage, errorMessage, dispatch]);

  // ✅ Update Order Status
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
      toast.success("Order status updated!");
    } catch (error) {
      toast.error("Failed to update order status!",error);
    }
  };

  // ✅ Delete Order
  const handleDeleteOrder = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await dispatch(deleteOrder({ token: user.token, id })).unwrap();
        toast.success("Order deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete order!",error);
      }
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🛒 Admin Orders</h2>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500 text-lg animate-pulse">Loading orders...</p>
          </div>
        ) : orders.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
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

                    {/* Delete Button */}
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDeleteOrder(order._id)}
                      title="Delete Order"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardHeader>

                  <CardContent className="space-y-3 text-sm text-gray-700">
                    <Separator />

                    {/* Editable Status Dropdown */}
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900">Status:</span>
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
                    </div>

                    <p>
                      <span className="font-semibold text-gray-900">Customer:</span>{" "}
                      {order.customerDetails?.fullName ||
                        order.customer?.name ||
                        "N/A"}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-900">Email:</span>{" "}
                      {order.customer?.email || "N/A"}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-900">Product:</span>{" "}
                      {order.items?.[0]?.product?.name || "N/A"}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-900">Quantity:</span>{" "}
                      {order.items?.[0]?.quantity || "—"}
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
            <p className="text-gray-500 text-lg">No orders found ⚙️</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;

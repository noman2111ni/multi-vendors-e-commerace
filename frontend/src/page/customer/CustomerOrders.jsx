import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyOrders } from "@/store/Slices/orderSlice";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, ChevronUp } from "lucide-react";

const CustomerOrders = () => {
    const dispatch = useDispatch();
    const { orders = [] } = useSelector(
        (state) => state.orders || {}
    );
    const { user } = useSelector((state) => state.auth || {});
    const [openOrderId, setOpenOrderId] = useState(null);

    useEffect(() => {
        if (user?.token) {
            dispatch(getMyOrders(user.token));
        }
        dispatch(getMyOrders(user.token));
    }, [dispatch, user]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "pending":
                return "bg-yellow-100 text-yellow-800 border-yellow-300";
            case "paid":
                return "bg-green-100 text-green-800 border-green-300";
            case "cancelled":
                return "bg-red-100 text-red-800 border-red-300";
            case "shipped":
                return "bg-blue-100 text-blue-800 border-blue-300";
            case "delivered":
                return "bg-purple-100 text-purple-800 border-purple-300";
            default:
                return "bg-gray-100 text-gray-700 border-gray-300";
        }
    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-gray-800 tracking-tight text-center">
                    🛍️ My Orders
                </h1>

                {orders.length === 0 ? (
                    <p className="text-gray-500 text-center text-lg">No orders found</p>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2">
                        {orders.map((order, index) => {
                            const totalPrice = order.items.reduce(
                                (sum, item) => sum + item.product.price * item.quantity,
                                0
                            );
                            const isOpen = openOrderId === order._id;

                            return (
                                <motion.div
                                    key={order._id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <Card className="border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all bg-white">
                                        <CardHeader className="pb-2 flex justify-between items-center">
                                            <CardTitle className="text-lg font-semibold text-gray-800">
                                                Order #{order._id.slice(-6)}
                                            </CardTitle>
                                            <Badge
                                                className={`${getStatusColor(
                                                    order.status
                                                )} text-xs px-3 py-1 rounded-full`}
                                            >
                                                {order.status}
                                            </Badge>
                                        </CardHeader>

                                        <Separator className="my-2" />

                                        <CardContent className="space-y-2 text-gray-700 text-sm">
                                            <p>
                                                <strong>Total:</strong>{" "}
                                                <span className="font-medium text-gray-900">
                                                    Rs. {order.totalAmount}
                                                </span>
                                            </p>
                                            <p>
                                                <strong>Date:</strong>{" "}
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                            <p>
                                                <strong>Payment:</strong>{" "}
                                                <Badge
                                                    className={`${getStatusColor(
                                                        order.paymentStatus
                                                    )} text-xs px-3 py-1 rounded-full`}
                                                >
                                                    {order.paymentStatus}
                                                </Badge>
                                            </p>

                                            {/* Order Items Summary */}
                                            <div className="mt-3 border-t pt-3">
                                                <div
                                                    onClick={() =>
                                                        setOpenOrderId(isOpen ? null : order._id)
                                                    }
                                                    className="flex justify-between items-center cursor-pointer"
                                                >
                                                    <div>
                                                        <p className="font-medium text-gray-800">
                                                            Order Summary ({order.items.length} items)
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            Total:{" "}
                                                            <span className="font-semibold text-gray-800">
                                                                Rs. {totalPrice}
                                                            </span>
                                                        </p>
                                                    </div>
                                                    {isOpen ? (
                                                        <ChevronUp className="text-gray-600" />
                                                    ) : (
                                                        <ChevronDown className="text-gray-600" />
                                                    )}
                                                </div>

                                                <AnimatePresence>
                                                    {isOpen && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: "auto" }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            transition={{ duration: 0.3 }}
                                                            className="mt-3 space-y-2 overflow-hidden"
                                                        >
                                                            {order.items.map((item) => (
                                                                <motion.div
                                                                    key={item._id}
                                                                    whileHover={{ scale: 1.02 }}
                                                                    className="flex items-center justify-between p-2 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition"
                                                                >
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-200 to-purple-400 flex items-center justify-center text-white font-semibold text-sm">
                                                                            {item.product?.name
                                                                                ? item.product.name.charAt(0).toUpperCase()
                                                                                : "?"}
                                                                        </div>
                                                                        <div>
                                                                            <p className="font-medium text-gray-800">
                                                                                {item.product?.name || "Unknown Product"}
                                                                            </p>
                                                                            <p className="text-xs text-gray-500">
                                                                                Qty: {item.quantity}
                                                                            </p>
                                                                        </div>
                                                                    </div>
                                                                    <p className="text-gray-700 font-semibold">
                                                                        Rs. {item.product.price * item.quantity}
                                                                    </p>
                                                                </motion.div>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerOrders;

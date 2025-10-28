import { useState } from "react";
import axios from "axios";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ShoppingBag, Loader2, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function CheckoutForm() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem("Multitoken");
            const { data } = await axios.post(

                "http://localhost:5000/api/orders/place",
                { customerDetails: formData },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert(`✅ ${data.message}`);
            console.log("Order placed:", data);
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                address: "",
                city: "",
            });
        } catch (error) {
            console.error(error.response?.data || error);
            alert("❌ Order placement failed!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-lg bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl p-8 space-y-5"
            >

                <Link to={'/cart'}>
                    <X
                        className="absolute right-3 top-3 w-5 h-5 text-gray-500 hover:text-gray-700 cursor-pointer transition-colors duration-200"
                    />
                </Link>

                <div className="flex items-center justify-center mb-6">
                    <ShoppingBag className="w-8 h-8 text-blue-600 mr-2" />
                    <h2 className="text-2xl font-semibold text-gray-800">Checkout</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                            Full Name
                        </label>
                        <input
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            placeholder="example@mail.com"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                            Phone
                        </label>
                        <input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            placeholder="+92 300 1234567"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 text-sm font-medium mb-1">
                            City
                        </label>
                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            placeholder="Lahore"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                        Address
                    </label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                        placeholder="House #123, Street 4, DHA Phase 5"
                    />
                </div>
                <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={loading}
                    type="submit"
                    className={`w-full flex items-center justify-center gap-2 py-3 mt-4 rounded-xl text-white font-medium text-lg shadow-lg transition-all duration-300 ${loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-700 hover:via-indigo-700 hover:to-blue-700"
                        }`}
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin w-5 h-5" /> Processing...
                        </>
                    ) : (
                        <>
                            <ShoppingBag className="w-5 h-5" /> Place Order
                        </>
                    )}
                </motion.button>

            </motion.form>
        </div>
    );
}

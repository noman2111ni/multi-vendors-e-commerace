/* eslint-disable no-unused-vars */
import Products from "@/components/Products";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-700 to-pink-500 text-white">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 "
        >
          Shoporia
        </motion.h2>
        <p className="text-base sm:text-lg lg:text-xl text-purple-100 mb-6 max-w-2xl mx-auto">
          Shop a wide selection of products from multiple vendors.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-purple-700 font-semibold px-6 py-2 sm:px-8 sm:py-3 rounded-xl shadow-md hover:bg-purple-200 transition"
        >
          Shop Now
        </motion.button>
      </motion.div>
      {/* Featured Products */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-white text-purple-800 rounded-t-3xl p-6 sm:p-10 lg:p-12"
      >
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-center sm:text-left">
          Featured Products
        </h3>
        <Products limit={3} />
      </motion.section>

      <Outlet />
    </div>
  );
};

export default HomePage;

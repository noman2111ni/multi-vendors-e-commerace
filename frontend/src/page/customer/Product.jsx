import Products from "@/components/Products";
import { fetchProducts } from "@/store/Slices/productSlice";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Filter, XCircle } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Product = () => {
  const dispatch = useDispatch();
  const [filter, setFilter] = useState("All");

  // Initial fetch
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Handle category filter
  const handleFilterChange = (category) => {
    setFilter(category);
    dispatch(fetchProducts(category === "All" ? null : category));
  };

  // Clear filter
  const clearFilter = () => {
    setFilter("All");
    dispatch(fetchProducts());
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 text-gray-900 px-4 sm:px-8 lg:px-16 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header Section */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <motion.h2
          className="
            text-center 
            text-3xl sm:text-3xl 
            font-extrabold 
            bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
            text-transparent bg-clip-text 
            drop-shadow-sm 
            capitalize
          "
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {filter === "All" ? "All Products" : `${filter} Products`}
        </motion.h2>

        {/* Filter Controls */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
                  flex items-center gap-2 
                  px-5 py-2.5 
                  bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
                  text-white 
                  font-medium 
                  rounded-full 
                  shadow-lg 
                  hover:shadow-xl 
                  transition-all 
                  duration-300
                "
              >
                <Filter className="w-4 h-4 text-gray-100" />
                <span>
                  {filter === "All"
                    ? "Filter Products"
                    : `Filter: ${filter}`}
                </span>
              </motion.button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="bg-white border border-gray-100 shadow-lg rounded-md">
              <DropdownMenuLabel className="text-sm text-gray-700 font-semibold">
                Filter by
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleFilterChange("All")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("Electronics")}
              >
                Electronics
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleFilterChange("Fashion")}>
                Fashion
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("Accessories")}
              >
                Accessories
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Clear Filter Button */}
          {filter !== "All" && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="
                flex items-center gap-1.5 
                px-3 py-2 
                text-red-600 
                font-medium 
                hover:text-red-700 
                hover:bg-red-50 
                rounded-full 
                transition-all 
                duration-200
              "
              onClick={clearFilter}
            >
              <XCircle className="w-4 h-4" />
              Clear
            </motion.button>
          )}
        </motion.div>
      </motion.div>

      {/* Product List */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Products selectedFilter={filter} />
      </motion.div>
    </motion.div>
  );
};

export default Product;

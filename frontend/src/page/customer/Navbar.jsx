import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Menu, X } from "lucide-react";
import { Logout } from "@/store/Slices/authSlice";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 sticky top-0 w-full z-50 shadow-md backdrop-blur-sm">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-pink-300 via-white to-purple-200 bg-clip-text text-transparent"
        >
          MyShop
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/home" className="text-white/90 hover:text-white transition-colors duration-200 font-medium">
            Home
          </Link>
          <Link to="/product" className="text-white/90 hover:text-white transition-colors duration-200 font-medium">
            Products
          </Link>
          <Link to="/cart" className="text-white/90 hover:text-white transition-colors duration-200 font-medium">
            Cart
          </Link>
          <Link to="/orders" className="text-white/90 hover:text-white transition-colors duration-200 font-medium">
            My Orders
          </Link>
        </div>

        {/* User Profile or Login */}
        <div className="hidden md:flex items-center">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer group">
                  <img
                    src={
                      user?.profileImage
                        ? `http://localhost:5000${user.profileImage}`
                        : "/default-avatar.png"
                    }
                    alt={user?.name || "User"}
                    className="w-10 h-10 rounded-full border border-white/20 object-cover group-hover:ring-2 group-hover:ring-pink-400 transition duration-200"
                  />
                  <span className="hidden sm:block text-white font-medium group-hover:text-pink-200 transition">
                    {user?.name || "Guest"}
                  </span>
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-52 mt-2 bg-white/90 backdrop-blur-md border border-gray-100 shadow-lg rounded-lg"
              >
                <DropdownMenuLabel className="font-semibold text-gray-700">
                  My Account
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                <Link to="/home/profile" className="flex items-center ">
                  <DropdownMenuItem className="text-gray-700 hover:bg-purple-100 transition rounded-md w-full">
                    <User className="w-4 h-4 mr-2" /> Profile
                  </DropdownMenuItem>
                </Link>

                <DropdownMenuItem className="text-gray-700 hover:bg-purple-100 transition rounded-md">
                  Team
                </DropdownMenuItem>

                <DropdownMenuItem className="text-gray-700 hover:bg-purple-100 transition rounded-md">
                  Subscription
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => dispatch(Logout())}
                  className="text-red-600 hover:bg-red-100 transition rounded-md cursor-pointer"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              to="/login"
              className="text-white/90 hover:text-white transition-colors duration-200 font-medium"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-pink-200 transition z-100"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu with Motion */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 right-0 w-full h-screen bg-gradient-to-b from-purple-800 via-indigo-900 to-indigo-950 flex flex-col justify-center items-center space-y-8 z-40"
          >
            {/* Menu Items Animation Container */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15, // delay between each link animation
                  },
                },
              }}
              className="flex flex-col items-center space-y-6 text-center"
            >
              {[
                { label: "Home", path: "/home" },
                { label: "Products", path: "/product" },
                { label: "Orders", path: "/orders" },
                { label: "Cart", path: "/cart" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: 80 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ type: "spring", stiffness: 80, damping: 10 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-semibold text-white/90 hover:text-white transition"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              {/* Conditional Buttons */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 80 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ type: "spring", stiffness: 80, damping: 10 }}
              >
                {user ? (
                  <button
                    onClick={() => {
                      dispatch(Logout());
                      setIsMenuOpen(false);
                    }}
                    className="mt-6 text-xl text-red-400 font-semibold hover:text-red-300 transition"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="mt-6 text-xl text-white/90 hover:text-white transition font-medium"
                  >
                    Login
                  </Link>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;

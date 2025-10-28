import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Edit2, Key } from "lucide-react";
import { useSelector } from "react-redux";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen px-6 py-10 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 transition-colors"
      aria-label="User Profile Section"
    >
      {/* Header */}
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-3xl font-extrabold mb-10 text-gray-800 dark:text-white text-center md:text-left"
      >
        My Profile
      </motion.h1>

      {/* Profile Card */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7, type: "spring", stiffness: 80 }}
        whileHover={{ scale: 1.01 }}
        className="max-w-4xl mx-auto bg-white/80 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-2xl rounded-3xl p-8 flex flex-col md:flex-row items-center gap-10"
      >
        {/* Profile Image */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="relative group"
        >
          <img
            src={
              user?.profileImage
                ? `http://localhost:5000${user.profileImage}`
                : "/default-avatar.png"
            }
            alt={user?.name || "User"}
            className="w-36 h-36 rounded-full object-cover border-4 border-indigo-300 dark:border-indigo-500 shadow-lg transition-transform"
          />

          {/* Edit Icon */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Edit Profile Picture"
            className="absolute bottom-2 right-2 bg-indigo-600 text-white p-2 rounded-full shadow-md hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 transition"
          >
            <Edit2 size={16} />
          </motion.button>
        </motion.div>

        {/* User Info */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex-1 space-y-5 text-center md:text-left"
        >
          {/* Name & Email */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 capitalize">
              {user?.name || "User Name"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {user?.email || "user@example.com"}
            </p>
          </div>

          {/* Role & Status */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-gray-300 font-medium">
                Role:
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 capitalize">
                {user?.role || "admin"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-gray-300 font-medium">
                Status:
              </span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  user?.status === "active"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300"
                    : "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
                }`}
              >
                {user?.status || "Active"}
              </span>
            </div>
          </div>

          {/* Other Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-gray-700 dark:text-gray-400">
            <p>
              <span className="font-medium text-gray-600 dark:text-gray-300">
                Joined:
              </span>{" "}
              Jan 2024
            </p>
            <p>
              <span className="font-medium text-gray-600 dark:text-gray-300">
                Phone:
              </span>{" "}
              +92 300 1234567
            </p>
            <p>
              <span className="font-medium text-gray-600 dark:text-gray-300">
                City:
              </span>{" "}
              Lahore
            </p>
            <p>
              <span className="font-medium text-gray-600 dark:text-gray-300">
                Country:
              </span>{" "}
              Pakistan
            </p>
          </div>

          {/* Buttons */}
          <motion.div
            className="pt-5 flex flex-wrap justify-center md:justify-start gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Edit Profile"
              className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg focus:ring-2 focus:ring-indigo-400 transition text-sm font-medium"
            >
              <Edit2 size={16} /> Edit Profile
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Change Password"
              className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-5 py-2.5 rounded-lg shadow hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md focus:ring-2 focus:ring-gray-400 transition text-sm font-medium"
            >
              <Key size={16} /> Change Password
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Profile;

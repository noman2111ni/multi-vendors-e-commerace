import { Input } from "./ui/input";
import { Bell } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { fetchNotifications } from "@/store/Slices/notificationSlice";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
const Navbar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const {notifications} = useSelector((state) => state.notification);

  // Fetch notifications when Navbar mounts
  useEffect(() => {
    dispatch(fetchNotifications());
    console.log(notifications);
  }, [dispatch]);

  // Count unread notifications safely
  const unreadCount = Array.isArray(notifications)
    ? notifications.filter((n) => !n.read).length
    : 0;

  return (
    <div className="p-4 flex justify-between items-center border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      {/* 🔍 Search Bar */}
      <div className="flex-1 mr-4">
        <Input
          placeholder="Search..."
          className="sm:w-96 rounded-full px-4 py-2 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
        />
      </div>

      {/* 🔔 Right Section */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* Notification Bell */}
        <div className="relative cursor-pointer">
          <Link to="/admin/notifications">
            <motion.div
              animate={{
                rotate: unreadCount > 0 ? [0, -15, 15, -10, 10, 0] : 0,
              }}
              transition={{ duration: 0.5 }}
            >
              <Bell className="w-6 h-6 text-gray-600 hover:text-indigo-500 transition duration-200" />
            </motion.div>

            {/* 🔴 Animated Unread Count */}
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  key="notif-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold px-1.5 rounded-full shadow"
                >
                  {unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* 👤 Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src={
                  user?.profileImage
                    ? `http://localhost:5000${user.profileImage}`
                    : "/default-avatar.png"
                }
                alt={user?.name || "User"}
                className="w-10 h-10 rounded-full border border-gray-200 object-cover hover:ring-2 hover:ring-indigo-400 transition"
              />
              <span className="hidden md:block font-medium text-gray-700 truncate max-w-[100px] capitalize">
                {user?.name || "Guest"}
              </span>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-44 mr-7 bg-white shadow-md border border-gray-200 rounded-md">
            <DropdownMenuLabel className="text-gray-500">
              My Account
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="hover:bg-indigo-50 transition">
              {user?.name}
            </DropdownMenuItem>
            <Link to="/admin/profile">
              <DropdownMenuItem className="hover:bg-indigo-50 transition">
                Profile
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600 hover:bg-red-50 transition">
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Navbar;

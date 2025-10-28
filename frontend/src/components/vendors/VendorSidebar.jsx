import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  Package,
  ShoppingCart,
  BarChart2,
  DollarSign,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Logout } from "@/store/Slices/authSlice";

const VendorSidebar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  // Vendor-specific menus
  const menus = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/vendor/dashboard" },
    { name: "Products", icon: <Package size={20} />, path: "/vendor/products" },
    { name: "Orders", icon: <ShoppingCart size={20} />, path: "/vendor/orders" },
    { name: "Reports", icon: <BarChart2 size={20} />, path: "/vendor/reports" },
    { name: "Payments", icon: <DollarSign size={20} />, path: "/vendor/payments" },
    { name: "Profile", icon: <User size={20} />, path: "/vendor/profile" },
    { name: "Support", icon: <HelpCircle size={20} />, path: "/vendor/support" },
    { name: "Settings", icon: <Settings size={20} />, path: "/vendor/settings" },
  ];

  const logout = () => {
    dispatch(Logout());
    navigate("/login");
  };

  return (
    <div
      className={`${isCollapsed ? "w-20" : "w-64"} h-screen p-4 transition-all duration-300 flex flex-col sticky top-0 font-sans border-r bg-white text-black shadow-md font-medium`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        {!isCollapsed && <h2 className="text-xl font-semibold capitalize">{user.role} Panel</h2>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 transition"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Menu Items */}
      <ul className="space-y-1 flex-1">
        {menus.map((menu, index) => (
          <li key={index}>
            <Link
              to={menu.path}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {menu.icon}
              {!isCollapsed && <span>{menu.name}</span>}
            </Link>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="mt-auto">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 p-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-black transition text-sm font-medium"
        >
          <LogOut size={18} />
          {!isCollapsed && "Logout"}
        </button>
      </div>
    </div>
  );
};

export default VendorSidebar;

import { Plus, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import {  useSelector } from "react-redux";
import { Link, useNavigate,Outlet } from "react-router-dom";

const Profile = () => {
    const { user } = useSelector((state) => state.auth);
    const [slideIn, setSlideIn] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => setSlideIn(true), 50);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        document.body.style.overflow = slideIn ? "hidden" : "auto";
        return () => (document.body.style.overflow = "auto");
    }, [slideIn]);

    const handleClose = () => {
        setSlideIn(false);
        setTimeout(() => navigate("/"), 500);
    };

    return (
        <>
            {/* Background dim overlay */}
            <div
                className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-700 ${slideIn ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={handleClose}
            />

            {/* Slide-in Profile Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-gradient-to-b from-purple-600 to-indigo-700 text-white shadow-2xl transform transition-transform duration-700 ease-in-out z-50 rounded-l-2xl  ${slideIn ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Close Button */}
                <X
                    className="absolute top-3 right-3 cursor-pointer hover:scale-110 transition-transform"
                    size={24}
                    onClick={handleClose}
                />

                {/* Profile Content */}
                <div className="max-w-md mx-auto p-6 mt-5 text-center">
                    <h2 className="text-3xl font-extrabold mb-6 tracking-tight">
                        My Profile
                    </h2>

                    {/* Avatar Section */}
                    <div className="relative inline-block mb-6">
                        <img
                            src={
                                user?.profileImage
                                    ? `http://localhost:5000${user.profileImage}`
                                    : "/default-avatar.png"
                            }
                            alt={user?.name || "User"}
                            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                        />
                        <div className="absolute bottom-1 right-2 bg-white text-purple-700 p-2 rounded-full cursor-pointer hover:bg-purple-200 transition">
                            <Link to="/home/update">
                                <Plus size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 shadow-md">
                        <h3 className="text-xl font-semibold mb-2">
                            {user?.name || "Guest User"}
                        </h3>
                        <p className="text-sm text-gray-200 mb-2">
                            <strong>Email:</strong> {user?.email || "N/A"}
                        </p>
                        <p className="text-sm text-gray-200 mb-2">
                            <strong>Role:</strong> {user?.role || "N/A"}
                        </p>
                        <p className="text-sm text-gray-200">
                            <strong>Joined:</strong>{" "}
                            {user?.createdAt
                                ? new Date(user.createdAt).toLocaleDateString()
                                : "N/A"}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-col gap-3">
                        <button className="w-full py-2 bg-white text-purple-700 font-semibold rounded-full hover:bg-purple-100 transition">
                            Edit Profile
                        </button>
                        <button
                            onClick={handleClose}
                            className="w-full py-2 bg-transparent border border-white rounded-full hover:bg-white hover:text-purple-700 transition"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
            <Outlet/>
        </>
    );
};

export default Profile;

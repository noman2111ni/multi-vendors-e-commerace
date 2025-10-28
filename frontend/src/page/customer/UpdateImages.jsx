import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { setUser } from "@/store/Slices/authSlice";
import { useNavigate } from "react-router-dom";

const UpdateImages = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    console.log("User Data:", user);
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert("Please select an image first!");

    const formData = new FormData();
    formData.append("profileImage", selectedFile);

    try {
      setUploading(true);
      const token = localStorage.getItem("Multitoken");

      // ✅ Correct URL: include user._id
      const res = await axios.put(
        `http://localhost:5000/api/auth/${user._id}/update`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile image updated successfully!");

      // ✅ Update redux user data if needed
      dispatch(setUser(res.data));
      navigate('/home/profile')


    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center w-full bg-amber-50/90 backdrop-blur-2xl text-gray-900 p-6 absolute top-0 z-[100]">

      <div className="bg-white text-black p-6 rounded-2xl shadow-xl w-full max-w-md text-center ">
        <h2 className="text-2xl font-bold mb-6">Update Profile Image</h2>

        <div className="relative inline-block mb-4">
          <img
            src={
              preview
                ? preview
                : user?.profileImage
                  ? `http://localhost:5000${user.profileImage}`
                  : "/default-avatar.png"
            }
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-purple-600 object-cover shadow-lg"
          />
        </div>

        <div className="mb-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
            file:rounded-full file:border-0 file:text-sm file:font-semibold 
            file:bg-purple-600 file:text-white hover:file:bg-purple-700 transition"
          />
        </div>

        <button
          onClick={handleUpload}
          disabled={uploading}
          className="w-full py-2 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition disabled:bg-gray-400"
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </div>
    </div>
  );
};

export default UpdateImages;

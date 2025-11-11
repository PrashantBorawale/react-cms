// src/Components/Post.jsx
import React from "react";
import { School, Email, Language, LocationOn } from "@mui/icons-material";

const Profile = () => {
  return (
    <div className="bg-gray-100 min-h-screen dark:bg-gray-900 text-gray-800 dark:text-white transition-all">
      {/* Page Title + Breadcrumb */}
      <div className="bg-[#1c283d] text-white rounded-lg shadow-md p-4 mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Profile</h2>
        <div className="flex items-center space-x-2">
          <span className="text-gray-400">🏠 /</span>
          <span className="text-blue-400 font-medium">User Profile</span>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-[#1c283d] rounded-xl shadow-lg overflow-hidden">
        {/* Cover Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1350&q=80"
            alt="Cover"
            className="w-full h-56 object-cover"
          />
          {/* Avatar */}
          <div className="absolute bottom-[-50px] left-1/2 transform -translate-x-1/2">
            <img
              src="https://cdn-icons-png.flaticon.com/512/147/147144.png"
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-[#1c283d] shadow-lg"
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="pt-16 pb-6 text-center">
          <h3 className="text-2xl font-semibold">Jonathan Deo</h3>
          <p className="text-gray-400">Designer</p>

          {/* Stats */}
          <div className="flex justify-center space-x-12 mt-6 text-gray-300">
            <div>
              <p className="text-lg font-bold">938</p>
              <p className="text-sm">Posts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction Card Below */}
      <div className="bg-[#1c283d] text-white p-3 rounded-lg shadow-md mt-6 max-w-md">
        <h3 className="text-lg font-semibold mb-3">Introduction</h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">
          Hello, I am Jonathan Deo. I love making websites and graphics. Lorem
          ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="space-y-3 text-gray-300 text-sm">
          <div className="flex items-center space-x-2">
            <School sx={{ fontSize: 18, color: "#00bcd4" }} />
            <span>Sir, P P Institute Of Science</span>
          </div>
          <div className="flex items-center space-x-2">
            <Email sx={{ fontSize: 18, color: "#00bcd4" }} />
            <span>xyzjonathan@gmail.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <Language sx={{ fontSize: 18, color: "#00bcd4" }} />
            <span>www.xyz.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <LocationOn sx={{ fontSize: 18, color: "#00bcd4" }} />
            <span>Newyork, USA - 100001</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

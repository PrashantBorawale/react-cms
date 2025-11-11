// src/Components/Main.jsx
import React, { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Main = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar on the left */}
      <Sidebar isSidebarOpen={isSidebarOpen} />

      <div className="flex flex-col w-full">
        {/* Navbar on top */}
        <Navbar onMenuClick={toggleSidebar} />

        {/* Main content area */}
        <div className="flex-1 p-4 bg-gray-100 dark:bg-gray-900 transition-all duration-300">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Main;

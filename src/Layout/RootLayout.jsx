import React from "react";
import { Outlet } from "react-router";
import Sidebar from "../Components/Sidebar/Sidebar";

const RootLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar fixed on left */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;

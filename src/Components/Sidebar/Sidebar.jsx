import React, { useState } from "react";
import {
  FaBars,
  FaHome,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaCalculator,
  FaExchangeAlt,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  const menuItems = [
    { icon: FaHome, label: "Dashboard", path: "/" },

    // Products / Inventory
    { icon: FaBoxOpen, label: "Products", path: "/dashboard/products" },

    // Employee Delivery
    { icon: FaUsers, label: "Employee Delivery", path: "/employee-delivery" },

    // Sales
    { icon: FaShoppingCart, label: "Sales", path: "/sales" },

    // Returns / Stock Update
    { icon: FaExchangeAlt, label: "Returns / Stock", path: "/returns" },

    // Accounting
    { icon: FaCalculator, label: "Accounting", path: "/accounting" },

    // Reports
    { icon: FaChartLine, label: "Reports", path: "/reports" },

    // Settings
    { icon: FaCog, label: "Settings", path: "/settings" },

  
  ];

  return (
    <div
      className={`${
        open ? "w-64" : "w-16"
      } bg-white shadow-md transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {open && (
          <h1 className="font-bold text-xl text-indigo-600">Dashboard</h1>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-md hover:bg-gray-100"
        >
          <FaBars size={18} />
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-2 py-4 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link
              to={item.path}
              key={index}
              className="flex items-center w-full px-3 py-2 text-gray-700 rounded-lg hover:bg-indigo-100 hover:text-indigo-600 transition"
            >
              <Icon className="text-lg" />
              {open && <span className="ml-3">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <button className="flex items-center text-gray-700 hover:text-red-500 transition">
          <FaSignOutAlt />
          {open && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

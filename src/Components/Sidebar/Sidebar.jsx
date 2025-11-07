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
  FaPlus,
} from "react-icons/fa";
import { NavLink } from "react-router";

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  const menuItems = [
    { icon: FaHome, label: "Dashboard", path: "/dashboard" },
    { icon: FaBoxOpen, label: "Products", path: "/dashboard/products" },
    { icon: FaUsers, label: "Employee Delivery", path: "/dashboard/employeeDelivery" },
    { icon: FaShoppingCart, label: "Sales", path: "/dashboard/sales" },
    { icon: FaExchangeAlt, label: "Returns / Stock", path: "/dashboard/returns" },
    { icon: FaCalculator, label: "Accounting", path: "/dashboard/accounting" },
    { icon: FaChartLine, label: "Reports", path: "/dashboard/reports" },
    { icon: FaPlus, label: "Add Products", path: "/dashboard/addProducts" },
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
          <h1 className="font-bold text-xl text-[#6679E0]">Dashboard</h1>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-md cursor-pointer hover:bg-gray-100"
        >
          <FaBars size={18} />
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-2 py-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center w-full px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-indigo-100 text-[#6679E0] font-medium"
                    : "text-gray-700 hover:bg-indigo-50 hover:text-[#6679E0]"
                }`
              }
            >
              <Icon className="text-lg" />
              {open && <span className="ml-3">{item.label}</span>}
            </NavLink>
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

import React, { useState } from "react";
import {
  FaBars,
  FaHome,
  FaChartBar,
  FaUsers,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearch,
} from "react-icons/fa";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { icon: FaHome, label: "Dashboard" },
    { icon: FaChartBar, label: "Analytics" },
    { icon: FaUsers, label: "Users" },
    { icon: FaCog, label: "Settings" },
  ];

  const dummyData = [
    { id: 1, name: "Utso Roy", email: "utso@example.com", role: "Admin" },
    { id: 2, name: "Naim", email: "naim@example.com", role: "User" },
    { id: 3, name: "Mim", email: "mim@example.com", role: "Moderator" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`${
          open ? "w-64" : "w-16"
        } bg-white shadow-md transition-all duration-300 flex flex-col`}
      >
        {/* Header of Sidebar */}
        <div className="flex items-center justify-between p-4 border-b">
          <h1
            className={`font-bold text-xl text-indigo-600 ${
              !open && "hidden"
            }`}
          >
            Dashboard
          </h1>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-gray-100"
          >
            <FaBars size={18} />
          </button>
        </div>

        {/* Sidebar Menu */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                className="flex items-center w-full px-3 py-2 text-gray-700 rounded-lg hover:bg-indigo-100 hover:text-indigo-600 transition"
              >
                <Icon className="text-lg" />
                {open && <span className="ml-3">{item.label}</span>}
              </button>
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between bg-white shadow px-4 py-3">
          <div className="flex items-center gap-3">
            <FaSearch size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="outline-none border-none text-sm bg-transparent"
            />
          </div>
          <div className="flex items-center gap-4">
            <FaBell size={18} className="text-gray-600 cursor-pointer" />
            <img
              src="https://i.pravatar.cc/40"
              alt="avatar"
              className="rounded-full w-8 h-8"
            />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Overview</h2>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition cursor-target cursor-pointer">
              <h3 className="text-gray-600 text-sm">Total Users</h3>
              <p className="text-2xl font-semibold mt-2">1,245</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition cursor-target cursor-pointer">
              <h3 className="text-gray-600 text-sm">Active Sessions</h3>
              <p className="text-2xl font-semibold mt-2">312</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition cursor-target cursor-pointer">
              <h3 className="text-gray-600 text-sm">Revenue</h3>
              <p className="text-2xl font-semibold mt-2">$12,450</p>
            </div>
          </div>

          {/* Dummy Table */}
          <div className="bg-white rounded-2xl shadow overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Role</th>
                </tr>
              </thead>
              <tbody>
                {dummyData.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4">{user.id}</td>
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Sidebar;

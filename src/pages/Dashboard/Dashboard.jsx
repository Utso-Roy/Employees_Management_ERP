import React from "react";
import { FaBell, FaSearch } from "react-icons/fa";

const Dashboard = () => {
  const dummyData = [
    { id: 1, name: "Utso Roy", email: "utso@example.com", role: "Admin" },
    { id: 2, name: "Naim", email: "naim@example.com", role: "User" },
    { id: 3, name: "Mim", email: "mim@example.com", role: "Moderator" },
  ];

  return (
    <div>
      {/* Header */}
      <header className="flex items-center justify-between bg-white shadow px-4 py-3 rounded-xl mb-6">
        <div className="flex items-center gap-3">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="outline-none border-none text-sm bg-transparent"
          />
        </div>
        <div className="flex items-center gap-4">
          <FaBell className="text-gray-600 cursor-pointer" />
          <img
            src="https://i.pravatar.cc/40"
            alt="avatar"
            className="rounded-full w-8 h-8"
          />
        </div>
      </header>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
          <h3 className="text-gray-600 text-sm">Total Users</h3>
          <p className="text-2xl font-semibold mt-2">1,245</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
          <h3 className="text-gray-600 text-sm">Active Sessions</h3>
          <p className="text-2xl font-semibold mt-2">312</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
          <h3 className="text-gray-600 text-sm">Revenue</h3>
          <p className="text-2xl font-semibold mt-2">$12,450</p>
        </div>
      </div>

      {/* Table */}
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
    </div>
  );
};

export default Dashboard;

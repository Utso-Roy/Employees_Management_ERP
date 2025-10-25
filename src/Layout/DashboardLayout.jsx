import React from 'react';
import Sidebar from '../Components/Sidebar/Sidebar';
import { Outlet } from 'react-router';

const DashboardLayout = () => {
    return (
        <div>
            <div className="flex h-screen">
      {/* Sidebar fixed on left */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
        <Outlet />
      </div>
    </div>
        </div>
    );
};

export default DashboardLayout;
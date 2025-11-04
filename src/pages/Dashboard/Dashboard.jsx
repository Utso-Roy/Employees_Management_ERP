import React, { useContext, useState } from "react";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Avatar } from "primereact/avatar";
import { Badge } from "primereact/badge";
import { FaBell, FaSearch } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";


const Dashboard = () => {


  const { user,logOut,setUser } = useContext(AuthContext)
  const navigate = useNavigate()
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleToggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
 logOut()
      .then(() => {
        setUser(null);
        toast.success("Logged out successfully");
        navigate('/')
      })
      .catch((error) => {
        toast.error("Logout failed: " + error.message);
      });

  };
  const summary = [
    {
      title: "Total Products",
      value: "1,245",
      color: "from-emerald-400 to-green-600",
      icon: "pi pi-box",
    },
    {
      title: "Total Sales",
      value: "$12,450",
      color: "from-blue-400 to-indigo-600",
      icon: "pi pi-shopping-cart",
    },
    {
      title: "Total Expenses",
      value: "$8,320",
      color: "from-rose-400 to-red-600",
      icon: "pi pi-wallet",
    },
    {
      title: "Net Profit",
      value: "$4,130",
      color: "from-amber-400 to-yellow-600",
      icon: "pi pi-chart-line",
    },
  ];

  const transactions = [
    {
      id: 1,
      product: "Rice 25kg",
      type: "Sale",
      amount: "$250",
      date: "2025-10-24",
      status: "Completed",
    },
    {
      id: 2,
      product: "Oil 5L",
      type: "Expense",
      amount: "$120",
      date: "2025-10-23",
      status: "Pending",
    },
    {
      id: 3,
      product: "Salt 10kg",
      type: "Sale",
      amount: "$90",
      date: "2025-10-22",
      status: "Completed",
    },
    {
      id: 4,
      product: "Sugar 20kg",
      type: "Expense",
      amount: "$140",
      date: "2025-10-21",
      status: "Completed",
    },
  ];

  console.log(user)

  const statusBodyTemplate = (rowData) => (
    <Badge
      value={rowData.status}
      severity={rowData.status === "Completed" ? "success" : "warning"}
    />
  );

  return (
    <div className=" bg-gradient-to-br from-slate-50 to-slate-200 relative">
      {/* Header */}
      <header className="flex items-center sticky top-0 z-50 justify-between bg-white/80 backdrop-blur-md shadow-lg px-6 py-4 rounded-xl mb-6">
      <div className="flex items-center gap-3">
        <FaSearch className="text-gray-500" />
        <InputText
          placeholder="Search..."
          className="border-none bg-transparent outline-none focus:ring-0"
        />
      </div>

      {/*  Notification + Avatar */}
      <div className="relative flex items-center gap-4">
        <FaBell className="text-gray-600 text-xl cursor-pointer" />

        {/*  Avatar */}
        <div className="relative">
          <div
            className="cursor-pointer"
            onClick={handleToggleDropdown}
          >
            <Avatar
              size="large"
              image={user?.photoURL || 'https://i.ibb.co.com/XPkbcLt/photo.png'}
              shape="circle"
            />
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100">
              <ul className="py-2 text-gray-700">
                  <Link to='/dashboard/profile'>
                  
                   <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Profile
                </li>
                  </Link>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Settings
                </li>
                <li
                  className="px-4 py-2 hover:bg-red-100 text-red-600 cursor-pointer"
                  onClick={handleLogout}
                >
                  Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {summary.map((item, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-2xl text-white shadow-lg bg-gradient-to-r ${item.color} hover:scale-105 transition-transform duration-300`}
          >
            <div className="flex items-center justify-between">
              <i className={`${item.icon} text-3xl opacity-90`}></i>
              <p className="text-2xl font-bold">{item.value}</p>
            </div>
            <p className="mt-2 text-sm opacity-90">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Transaction Table */}
      <Card title="Recent Transactions" className="rounded-2xl shadow-md">
        <DataTable
          value={transactions}
          paginator
          rows={5}
          stripedRows
          responsiveLayout="scroll"
          className="p-datatable-sm"
        >
          <Column field="id" header="#" style={{ width: "5%" }}></Column>
          <Column field="product" header="Product"></Column>
          <Column field="type" header="Type"></Column>
          <Column field="amount" header="Amount"></Column>
          <Column field="date" header="Date"></Column>
          <Column
            field="status"
            header="Status"
            body={statusBodyTemplate}
          ></Column>
        </DataTable>
      </Card>
    </div>
  );
};

export default Dashboard;

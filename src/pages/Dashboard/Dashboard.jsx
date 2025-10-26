import React from "react";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Avatar } from "primereact/avatar";
import { Badge } from "primereact/badge";
import { FaBell, FaSearch } from "react-icons/fa";

import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

const Dashboard = () => {
  // Dummy Summary Data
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

  // Dummy Transaction Table Data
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

  const statusBodyTemplate = (rowData) => (
    <Badge
      value={rowData.status}
      severity={rowData.status === "Completed" ? "success" : "warning"}
    />
  );

  return (
    <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-200 min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between bg-white/80 backdrop-blur-md shadow-lg px-6 py-4 rounded-2xl mb-8">
        <div className="flex items-center gap-3">
          <FaSearch className="text-gray-500" />
          <InputText
            placeholder="Search..."
            className="border-none bg-transparent outline-none focus:ring-0"
          />
        </div>
        <div className="flex items-center gap-4">
          <FaBell className="text-gray-600 text-xl cursor-pointer" />
          <Avatar image="https://i.pravatar.cc/40" shape="circle" />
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

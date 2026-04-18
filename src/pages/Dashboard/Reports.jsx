import React, { useState } from "react";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import {
  TrendingUp,
  TrendingDown,
  DollarSign,
} from "lucide-react";

const fmt = (n) => `৳${Number(n).toLocaleString()}`;

const Reports = () => {
  const [sales] = useState(50000);
  const [returns] = useState(8000);

  const net = sales - returns;

  const chartData = [
    { name: "Jan", sales: 12000, returns: 2000 },
    { name: "Feb", sales: 18000, returns: 3000 },
    { name: "Mar", sales: 20000, returns: 3000 },
  ];

  const tableData = [
    { id: "SL-1001", type: "বিক্রয়", amount: 16000 },
    { id: "RT-1002", type: "রিটার্ন", amount: 2000 },
  ];

  return (
    <div className="min-h-screen bg-[#f2f2f2] p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">
        📊 রিপোর্টস ড্যাশবোর্ড
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        
        <Card className="bg-white shadow border-b-2 border-b-green-600 rounded-xl">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">মোট বিক্রয়</p>
              <h2 className="text-xl font-bold text-green-600">
                {fmt(sales)}
              </h2>
            </div>
            <TrendingUp className="text-green-500" />
          </div>
        </Card>

        <Card className="bg-white shadow border-b-2 border-b-red-600  rounded-xl">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">মোট রিটার্ন</p>
              <h2 className="text-xl font-bold text-red-600">
                {fmt(returns)}
              </h2>
            </div>
            <TrendingDown className="text-red-500" />
          </div>
        </Card>

        <Card className="bg-white border-b-2 border-b-blue-600 shadow rounded-xl">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">নেট আয়</p>
              <h2
                className={`text-xl font-bold ${
                  net >= 0 ? "text-blue-600" : "text-red-600"
                }`}
              >
                {fmt(net)}
              </h2>
            </div>
            <DollarSign className="text-blue-500" />
          </div>
        </Card>
      </div>

      {/* Chart */}
      <Card className="mb-6 shadow rounded-xl bg-gray-900 text-white">
        <h2 className="font-semibold mb-4 text-gray-400">
          মাসভিত্তিক রিপোর্ট
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />

            <XAxis
              dataKey="name"
              stroke="#9ca3af"
              tick={{ fill: "#9ca3af", fontSize: 12 }}
            />

            <YAxis
              stroke="#9ca3af"
              tick={{ fill: "#9ca3af", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
              labelStyle={{ color: "#9ca3af" }}
            />

            <Bar
              dataKey="sales"
              fill="#22c55e"
              radius={[6, 6, 0, 0]}
              animationDuration={800}
            />

            <Bar
              dataKey="returns"
              fill="#ef4444"
              radius={[6, 6, 0, 0]}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Table */}
      <Card className="shadow rounded-xl">
        <h2 className="font-semibold mb-4">সাম্প্রতিক লেনদেন</h2>

        <DataTable value={tableData} paginator rows={5}>
          <Column field="id" header="আইডি" />
          <Column field="type" header="ধরণ" />
          <Column
            field="amount"
            header="পরিমাণ"
            body={(row) => (
              <span
                className={`font-bold ${
                  row.type === "বিক্রয়"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {fmt(row.amount)}
              </span>
            )}
          />
        </DataTable>
      </Card>
    </div>
  );
};

export default Reports;
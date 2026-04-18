import React from "react";
import { DollarSign, TrendingUp, TrendingDown, FileText } from "lucide-react";

const fmt = (n) => `৳${Number(n).toLocaleString()}`;

const Accounting = () => {
  const totalSales = 50000;
  const totalReturns = 8000;

  const netIncome = totalSales - totalReturns;
  const totalTransactions = 12;

  return (
    <div className="min-h-screen bg-[#f2f2f2] p-6">
      {/* Header */}
      <h1 className="text-xl font-bold mb-6">হিসাব ব্যবস্থাপনা</h1>

      {/* Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        
        {/* Total Sales */}
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">মোট বিক্রয়</span>
            <TrendingUp className="text-green-500" />
          </div>
          <h2 className="text-xl font-bold text-green-600">
            {fmt(totalSales)}
          </h2>
        </div>

        {/* Returns */}
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">মোট রিটার্ন</span>
            <TrendingDown className="text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-red-600">
            {fmt(totalReturns)}
          </h2>
        </div>

        {/* Net Income */}
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">নেট আয়</span>
            <DollarSign className="text-blue-500" />
          </div>
          <h2
            className={`text-xl font-bold ${
              netIncome >= 0 ? "text-blue-600" : "text-red-600"
            }`}
          >
            {fmt(netIncome)}
          </h2>
        </div>

        {/* Transactions */}
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">মোট লেনদেন</span>
            <FileText className="text-gray-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-700">
            {totalTransactions}
          </h2>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">সারাংশ</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>মোট বিক্রয়:</span>
            <span className="font-medium text-green-600">
              {fmt(totalSales)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>মোট রিটার্ন:</span>
            <span className="font-medium text-red-600">
              {fmt(totalReturns)}
            </span>
          </div>

          <div className="border-t pt-3 flex justify-between font-bold">
            <span>নেট আয়:</span>
            <span
              className={
                netIncome >= 0 ? "text-blue-600" : "text-red-600"
              }
            >
              {fmt(netIncome)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accounting;
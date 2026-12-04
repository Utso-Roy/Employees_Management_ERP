import { MetricCard, PageHeader, TableRegion } from "../../Components/Presentation";
import React, { useState } from "react";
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
  Legend,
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
    <div lang="bn">
      <PageHeader title="রিপোর্টস ড্যাশবোর্ড" />
      <div className="metrics-grid">
        <MetricCard label="মোট বিক্রয়" value={fmt(sales)} icon={<TrendingUp />} tone="success" />
        <MetricCard label="মোট রিটার্ন" value={fmt(returns)} icon={<TrendingDown />} tone="danger" />
        <MetricCard label="নেট আয়" value={fmt(net)} icon={<DollarSign />} />
      </div>

      {/* Chart */}
      <section className="panel panel-padding mb-5">
        <h2 className="section-heading mb-4">
          মাসভিত্তিক রিপোর্ট
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

            <XAxis
              dataKey="name"
              stroke="#475569"
              tick={{ fill: "#475569", fontSize: 12 }}
            />

            <YAxis width={40} tickFormatter={(value) => value >= 1000 ? (value / 1000) + "k" : value}
              stroke="#475569"
              tick={{ fill: "#475569", fontSize: 12 }}
            />

            <Tooltip formatter={(value) => fmt(value)} />
            <Legend />

            <Bar
              dataKey="sales" name="বিক্রয়"
              fill="#4338ca"
              radius={[6, 6, 0, 0]}
              isAnimationActive={false}
            />

            <Bar
              dataKey="returns" name="রিটার্ন"
              fill="#b91c1c"
              radius={[6, 6, 0, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Table */}
      <section className="panel">
        <h2 className="section-heading panel-padding">সাম্প্রতিক লেনদেন</h2>

        <TableRegion label="সাম্প্রতিক লেনদেন">
          <DataTable
            tableStyle={{ minWidth: "292px" }} value={tableData} paginator rows={5}
            paginatorTemplate="PrevPageLink PageLinks NextPageLink"
            emptyMessage="কোন লেনদেন পাওয়া যায়নি">
            <Column field="id" header="আইডি" />
            <Column field="type" header="ধরণ" />
            <Column
              field="amount" className="numeric"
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
        </TableRegion>
      </section>
    </div>
  );
};

export default Reports;
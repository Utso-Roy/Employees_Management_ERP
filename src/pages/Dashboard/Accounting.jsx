import { MetricCard, PageHeader } from "../../Components/Presentation";
import { DollarSign, TrendingUp, TrendingDown, FileText } from "lucide-react";

const fmt = (n) => `৳${Number(n).toLocaleString()}`;

const Accounting = () => {
  const totalSales = 50000;
  const totalReturns = 8000;

  const netIncome = totalSales - totalReturns;
  const totalTransactions = 12;

  return (
    <div lang="bn">
      <PageHeader title="হিসাব ব্যবস্থাপনা" />
      <div className="metrics-grid">
        <MetricCard label="মোট বিক্রয়" value={fmt(totalSales)} icon={<TrendingUp />} tone="success" />
        <MetricCard label="মোট রিটার্ন" value={fmt(totalReturns)} icon={<TrendingDown />} tone="danger" />
        <MetricCard label="নেট আয়" value={fmt(netIncome)} icon={<DollarSign />} />
        <MetricCard label="মোট লেনদেন" value={totalTransactions} icon={<FileText />} />
      </div>

      {/* Summary Section */}
      <div className="panel panel-padding">
        <h2 className="section-heading mb-4">সারাংশ</h2>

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
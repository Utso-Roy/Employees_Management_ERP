// src/pages/Dashboard/payroll/Payroll.jsx
import { useState } from "react";
import { Banknote, CircleCheck, Clock3, FileText, Wallet, X } from "lucide-react";
import { Dialog } from "primereact/dialog";
import { toast } from 'react-toastify';
import usePayroll from '../../../hooks/usePayroll';
import PageHeader from "../../../Components/common/PageHeader";
import MetricGrid from "../../../Components/common/MetricGrid";
import RecordsTable from "../../../Components/common/RecordsTable";
import { personColumn, statusColumn } from "../../../Components/common/RecordFields";
import StatusTag from "../../../Components/common/StatusTag";
import { money } from "../../../Utils/hrFormat";
import dayKey from "../../../Utils/calendar";

const amounts = [["basic", "Basic salary"], ["allowances", "Allowances"], ["deductions", "Deductions"], ["net", "Net salary"]];

export default function Payroll() {
  const { payroll, getPayslip } = usePayroll();
  const [month, setMonth] = useState(() => dayKey().slice(0, 7));
  const [preview, setPreview] = useState(null);
  const rows = payroll.filter((row) => row.month === month);
  const sum = (status) => money(rows.reduce((total, row) => total + (!status || row.status === status ? row.net : 0), 0));
  const columns = [
    personColumn(),
    ...amounts.map(([field, header]) => ({ field, header, body: (row) => money(row[field]) })),
    { field: "month", header: "Month" }, statusColumn,
    { header: "Payslip", body: (row) => <button type="button" className="button secondary whitespace-nowrap" onClick={async () => {
      try { setPreview(await getPayslip(row.id)); }
      catch (error) { toast.error(error.message); }
    }}>
      <FileText size={15} /> Generate payslip</button> },
  ];

  return (
    <>
      <PageHeader title="Payroll" description="Review monthly payouts and generate employee payslip previews." />
      <MetricGrid items={[
        ["Total net payroll", sum(), Wallet], ["Paid", sum("Paid"), CircleCheck, "success"],
        ["Pending payout", sum("Pending"), Clock3, "warning"], ["Employees on payroll", rows.length, Banknote],
      ]} />
      <RecordsTable title="Payroll records" rows={rows} columns={columns} filters={
        <input type="month" className="field" aria-label="Payroll month" value={month} onChange={(event) => setMonth(event.target.value)} />
      } />
      {preview && <Dialog visible modal header="Payslip preview" closeIcon={<X size={18} />} onHide={() => setPreview(null)}
        className="workflow-dialog" style={{ width: "32rem" }}>
        <div className="space-y-4 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div><h3 className="font-bold">{preview.employee}</h3><p className="text-sm text-slate-600">{preview.department} · {preview.month}</p></div>
            <StatusTag status={preview.status} />
          </div>
          <dl className="payslip-breakdown">{amounts.map(([field, label]) => (
            <div key={field}><dt>{label}</dt><dd>{money(preview[field])}</dd></div>
          ))}</dl>
        </div>
      </Dialog>}
    </>
  );
}

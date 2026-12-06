// src/pages/Dashboard/reports/Reports.jsx
import { useState } from "react";
import { CalendarCheck, CalendarOff, ClipboardList, Download, Wallet } from "lucide-react";
import useReports from '../../../hooks/useReports';
import PageSkeleton from '../../../Components/common/PageSkeleton';
import PageHeader from "../../../Components/common/PageHeader";
import MetricGrid from "../../../Components/common/MetricGrid";
import ReportChart from "../../../Components/common/ReportChart";
import DepartmentFilter from "../../../Components/common/DepartmentFilter";
import safeCsv from "../../../Components/common/csv";

import { offsetDay } from "../../../Utils/calendar";
import { money } from "../../../Utils/hrFormat";

const icons = { attendance: CalendarCheck, payroll: Wallet, leaves: CalendarOff, tasks: ClipboardList };
const colors = ["#5046df", "#0f8a83", "#c17916", "#8658cc"];

export default function Reports() {
  const [from, setFrom] = useState(() => offsetDay(-30));
  const [to, setTo] = useState(() => offsetDay(14));
  const [department, setDepartment] = useState("");
  const datesValid = !from || !to || from <= to;
  const { data, error } = useReports(from, to, department);
  const reports = data ?? [];
  function download() {
    const lines = [["Report", "Status", "Value", "Unit", "Department", "From", "To"],
      ...reports.flatMap(({ source, title, data }) => data.map(({ name, value }) => [
        title, name, value, source === "payroll" ? "USD" : source === "leaves" ? "Days" : "Records", department || "All", from, to,
      ]))];
    const csv = lines.map((row) => row.map((value) => '"' + safeCsv(value) + '"').join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "peopleops-reports.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <PageHeader title="Reports" description="Compare attendance, payroll, leave, and performance across your workforce.">
        <button className="button" onClick={download} disabled={!reports.some((report) => report.count)}>
          <Download size={16} /> Export CSV
        </button>
      </PageHeader>
      <MetricGrid items={reports.map(({ count, title, source }) => [title, count, icons[source], null, "Records in selected range"])} />
      <div className="panel report-filters">
        <label>From <input className="field" type="date" value={from} onChange={(event) => setFrom(event.target.value)} /></label>
        <label>To <input className="field" type="date" value={to} onChange={(event) => setTo(event.target.value)} /></label>
        <DepartmentFilter value={department} onChange={setDepartment} />
        {!datesValid && <p role="alert" className="form-error">The end date must be on or after the start date.</p>}
      </div>
      {error && <p className="form-error" role="alert">{error.message}</p>}
      {!data && !error && datesValid && <PageSkeleton />}
      <div className="chart-grid">
        {reports.map(({ id, source, title, description, data }, index) => <ReportChart key={id} title={title}
          description={description} data={data} color={colors[index]} format={source === "payroll" ? money : undefined} />)}
      </div>
    </>
  );
}

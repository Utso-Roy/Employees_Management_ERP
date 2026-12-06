// src/pages/Dashboard/overview/Overview.jsx
import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, CalendarCheck, CalendarOff, ClipboardList, Users } from "lucide-react";
import useDashboard from '../../../hooks/useDashboard';
import PageSkeleton from '../../../Components/common/PageSkeleton';
import PageHeader from "../../../Components/common/PageHeader";
import MetricGrid from "../../../Components/common/MetricGrid";
import RecordsTable from "../../../Components/common/RecordsTable";
import ReportChart from "../../../Components/common/ReportChart";
import { personColumn, statusColumn } from "../../../Components/common/RecordFields";
export default function Overview() {
  const [period, setPeriod] = useState(7);
  const { data, error } = useDashboard(period);
  return (
    <>
      <PageHeader title="Overview" description="Monitor headcount, attendance, and work that needs your attention.">
        <Link to="/dashboard/reports" className="button secondary">View reports <ArrowUpRight size={16} /></Link>
      </PageHeader>
      {data && <MetricGrid items={[
        ["Total employees", data.totalEmployees, Users, null, "Across all departments"],
        ["Present today", data.presentToday, CalendarCheck, "success", "Includes late arrivals and half days"],
        ["On leave", data.onLeave, CalendarOff, "warning", "Employees away today"],
        ["Open tasks", data.openTasks, ClipboardList, null, "Across all teams"],
      ]} />}
      <div className="section-toolbar">
        <h2 className="section-heading">Workforce analytics</h2>
        <select className="field" aria-label="Attendance trend period" value={period} onChange={(event) => setPeriod(Number(event.target.value))}>
          <option value={7}>Last 7 days</option><option value={14}>Last 14 days</option><option value={21}>Last 21 days</option>
        </select>
      </div>
      {error && <p role="alert" className="form-error">{error.message}</p>}
      {!data && !error && <PageSkeleton />}
      {data && <>
      <div className="chart-grid">
        <ReportChart title="Attendance trend" description="Employees with a recorded check-in status per day" data={data.trend} line />
        <ReportChart title="Department distribution" description="Headcount by department" color="#0f8a83"
          data={data.distribution} />
      </div>
      <div className="overview-bottom">
        <div className="space-y-4 min-w-0">
          <RecordsTable title="New hires" rows={data.newHires} columns={[personColumn("name"), { field: "department", header: "Department" },
            { field: "joined", header: "Joined" }, statusColumn]} />
          <RecordsTable title="Pending leave requests" rows={data.pending} columns={[personColumn(),
            { field: "type", header: "Type" }, { field: "from", header: "From" }, { field: "days", header: "Days" }, statusColumn]} />
        </div>
        <section className="panel panel-padding activity-panel">
          <h2 className="section-heading">Recent activity</h2>
          <ul>{data.activity.map(({ id, employee, detail, date, type }) => {
            const Icon = type === "hire" ? Users : type === "leave" ? CalendarOff : ClipboardList;
            return <li key={id}><span className="activity-icon"><Icon size={16} /></span>
              <div><strong>{employee}</strong><p>{detail}</p><time>{date}</time></div>
            </li>;
          })}</ul>
        </section>
      </div>
      </>}
    </>
  );
}

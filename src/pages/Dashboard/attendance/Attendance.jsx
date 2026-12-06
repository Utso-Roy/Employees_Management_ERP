// src/pages/Dashboard/attendance/Attendance.jsx
import { useState } from "react";
import { CalendarCheck, Clock3, Plus, Timer, UserMinus } from "lucide-react";
import { toast } from "react-toastify";
import useAttendance from "../../../hooks/useAttendance";
import PageHeader from "../../../Components/common/PageHeader";
import MetricGrid from "../../../Components/common/MetricGrid";
import RecordsTable from "../../../Components/common/RecordsTable";
import EditorDialog from "../../../Components/common/EditorDialog";
import DepartmentFilter from "../../../Components/common/DepartmentFilter";
import optionsFor, { employeeOptions } from '../../../Components/common/recordOptions';
import { personColumn, statusColumn } from "../../../Components/common/RecordFields";
import { attendanceStatuses } from "../../../config/hrOptions";
import dayKey from "../../../Utils/calendar";

const columns = [
  personColumn(), { field: "department", header: "Department" },
  { field: "checkIn", header: "Check-in", body: ({ checkIn }) => checkIn || "—" },
  { field: "checkOut", header: "Check-out", body: ({ checkOut }) => checkOut || "—" },
  { field: "hours", header: "Work hours", body: ({ hours }) => hours.toFixed(1) + " h" }, statusColumn,
];

export default function Attendance() {
  const { employees, attendance, markAttendance } = useAttendance();
  const [date, setDate] = useState(dayKey);
  const [department, setDepartment] = useState("");
  const [editing, setEditing] = useState(false);
  const monthly = attendance.filter((row) => row.date.slice(0, 7) === date.slice(0, 7) && (!department || row.department === department));
  const count = (status) => monthly.filter((row) => row.status === status).length;

  async function save(values) {
    try {
      await markAttendance(values);
      setDate(values.date);
      setDepartment("");
      setEditing(false);
      toast.success("Attendance saved");
    } catch (error) {
      toast.error(error.message);
    }
  }
  return (
    <>
      <PageHeader title="Attendance" description="Track daily check-ins and review attendance totals for the selected month.">
        <button className="button" onClick={() => setEditing(true)}><Plus size={16} /> Mark attendance</button>
      </PageHeader>
      <MetricGrid items={[
        ["Present this month", count("Present"), CalendarCheck, "success"], ["Late arrivals", count("Late"), Clock3, "warning"],
        ["Absences", count("Absent"), UserMinus, "danger"], ["Half days", count("Half Day"), Timer],
      ]} />
      <RecordsTable title="Daily attendance" columns={columns} rows={monthly.filter((row) => row.date === date)}
        filters={<>
          <input className="field" type="date" aria-label="Attendance date" value={date} onChange={(event) => setDate(event.target.value)} />
          <DepartmentFilter value={department} onChange={setDepartment} />
        </>} />
      {editing && <EditorDialog title="Mark attendance" onClose={() => setEditing(false)} onSave={save}
        fields={[
          { name: "employeeId", label: "Employee", options: employeeOptions(employees) },
          { name: "date", label: "Date", type: "date", value: date || dayKey() },
          { name: "status", label: "Status", options: optionsFor(attendanceStatuses), value: "Present" },
          { name: "checkIn", label: "Check-in", type: "time", value: "09:00", required: false },
          { name: "checkOut", label: "Check-out", type: "time", value: "17:00", required: false },
        ]}
        validate={({ status, checkIn, checkOut }) => {
          if (status === "Absent") return;
          if (!checkIn) return { field: "checkIn", message: "Enter a check-in time." };
          if (checkOut && checkOut <= checkIn) return { field: "checkOut", message: "Check-out must be after check-in." };
        }} />}
    </>
  );
}

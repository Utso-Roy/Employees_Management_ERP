// src/pages/Dashboard/employees/EmployeeDrawer.jsx
import { Briefcase, Building2, Calendar, Mail, MapPin, Phone, X } from "lucide-react";
import { Sidebar } from "primereact/sidebar";
import { EmployeeAvatar, EmployeeStatus } from "./EmployeeCard";
import { emptyAttendance, formatJoinDate } from "../../../Utils/hrFormat";

function Detail({ icon, label, children }) {
  const Icon = icon;
  return (
    <div className="flex items-start gap-3">
      <Icon size={16} className="mt-1 shrink-0 text-indigo-600" aria-hidden="true" />
      <div className="min-w-0 wrap-break-word">
        <dt className="text-xs font-medium text-slate-600">{label}</dt>
        <dd className="text-sm text-slate-900">{children}</dd>
      </div>
    </div>
  );
}

export default function EmployeeDrawer({ employee, onClose }) {
  const { present, absent, leaveTaken, leaveRemaining } = employee?.attendance ?? emptyAttendance;
  return (
    <Sidebar className="p-5 "  visible={Boolean(employee)} position="right" onHide={onClose} header="Employee details"
      closeIcon={<X size={16} aria-hidden="true" />} style={{ width: "min(100vw, 26rem)" }} blockScroll>
      {employee && (
        <div className="space-y-6 ">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <EmployeeAvatar name={employee.name} />
            <div className="min-w-0 flex-1 wrap-break-word">
              <h2 className="text-lg font-bold">{employee.name}</h2>
              <p className="text-sm text-slate-600">{employee.employeeCode ?? employee.id}</p>
            </div>
            <EmployeeStatus status={employee.status} />
          </div>
          <section>
            <h3 className="mb-3 text-sm font-semibold">Contact information</h3>
            <dl className="space-y-3">
              <Detail icon={Mail} label="Email"><a href={`mailto:${employee.email}`}>{employee.email}</a></Detail>
              <Detail icon={Phone} label="Phone"><a href={`tel:${employee.phone.replace(/[^+\d]/g, "")}`}>{employee.phone}</a></Detail>
              {employee.location && <Detail icon={MapPin} label="Location">{employee.location}</Detail>}
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-sm font-semibold">Job details</h3>
            <dl className="space-y-3">
              <Detail icon={Briefcase} label="Designation">{employee.designation}</Detail>
              <Detail icon={Building2} label="Department">{employee.department}</Detail>
              <Detail icon={Calendar} label="Joined">{formatJoinDate(employee.joinDate)}</Detail>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-sm font-semibold">Attendance and leave summary</h3>
            <dl className="grid grid-cols-2 gap-2">
              {Object.entries({ "Days present": present, "Days absent": absent, "Leave days taken": leaveTaken, "Leave days remaining": leaveRemaining }).map(([label, value]) => (
                <div key={label} className="rounded-xl border border-slate-200 p-3">
                  <dt className="text-xs text-slate-600">{label}</dt>
                  <dd className="mt-1 text-lg font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      )}
    </Sidebar>
  );
}

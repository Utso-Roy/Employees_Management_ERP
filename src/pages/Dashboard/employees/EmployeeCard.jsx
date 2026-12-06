// src/pages/Dashboard/employees/EmployeeCard.jsx
import { Avatar } from "primereact/avatar";
import StatusTag from "../../../Components/common/StatusTag";
import { Building2, Eye, Pencil, Trash2, Users } from "lucide-react";
export function EmployeeAvatar({ name }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0].toUpperCase()).join("");
  return (
    <Avatar label={initials} shape="circle" style={{ background: "#eef2ff", color: "#4338ca", flexShrink: 0 }} aria-hidden="true" />
  );
}

export function EmployeeStatus({ status }) {
  return <StatusTag status={status} />;
}

export function EmployeeActions({ employee, onView, onEdit, onDelete }) {
  const actions = [
    ["View", Eye, onView],
    ["Edit", Pencil, onEdit],
    ["Delete", Trash2, onDelete],
  ];

  return (
    <div className="flex gap-1">
      {actions.map((item) => {
        const [label, Icon, action] = item;
        return (
          <button
            key={label}
            type="button"
            className={`icon-button ${label === "Delete" ? "hover:bg-red-50 hover:text-red-700" : ""}`}
            aria-label={`${label} ${employee.name}`}
            title={`${label} ${employee.name}`}
            onClick={() => action(employee)}
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

export function EmployeeEmpty() {
  return (
    <div className="grid justify-items-center gap-2 px-4 py-12 text-center text-sm">
      <Users size={32} className="text-indigo-600" aria-hidden="true" />
      <p className="font-semibold text-slate-900">No employees found.</p>
      <p className="text-slate-600">Try a different search or clear the filters.</p>
    </div>
  );
}

export default function EmployeeCard({ employee, ...actions }) {
  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <EmployeeAvatar name={employee.name} />
        <div className="min-w-0 wrap-break-word">
          <h3 className="font-semibold text-slate-900">{employee.name}</h3>
          <p className="text-sm text-slate-600">{employee.designation}</p>
        </div>
      </div>
      <p className="my-4 flex items-center gap-2 text-sm text-slate-600">
        <Building2 size={16} aria-hidden="true" /> {employee.department}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
        <EmployeeStatus status={employee.status} />
        <EmployeeActions employee={employee} {...actions} />
      </div>
    </article>
  );
}

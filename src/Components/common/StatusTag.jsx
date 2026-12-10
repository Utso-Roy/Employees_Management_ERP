// src/Components/common/StatusTag.jsx
import { Tag } from "primereact/tag";

const colors = {
  Active: "success", Present: "success", Approved: "success", Paid: "success", Completed: "success", Low: "success",
  Pending: "warning", Late: "warning", "Half Day": "warning", "On Leave": "warning", "In Progress": "warning", Medium: "warning",
  Inactive: "danger", Absent: "danger", Rejected: "danger", Blocked: "danger", High: "danger",
};

export default function StatusTag({ status }) {
  return <Tag className="m-[4px] p-[4px]" value={status} severity={colors[status] || "info"} rounded />;
}

// src/Components/common/RecordFields.jsx
import { Avatar } from "primereact/avatar";
import StatusTag from "./StatusTag";

export default function RecordFields({ name }) {
  const initials = name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("");
  return <span className="table-person"><Avatar label={initials} shape="circle" aria-hidden="true" />{name}</span>;
}

// Column definitions use the table cell components above.
// eslint-disable-next-line react-refresh/only-export-components
export function personColumn(field = "employee", header = "Employee") {
  return { field, header, body: (row) => <RecordFields name={row[field]} /> };
}

// eslint-disable-next-line react-refresh/only-export-components
export const statusColumn = { field: "status", header: "Status", body: ({ status }) => <StatusTag status={status} /> };


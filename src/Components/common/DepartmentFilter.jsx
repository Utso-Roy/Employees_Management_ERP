// src/Components/common/DepartmentFilter.jsx
import useWorkspace from "../../layouts/useWorkspace";

export default function DepartmentFilter({ value, onChange }) {
  const { departments } = useWorkspace();
  return (
    <select className="field" aria-label="Department" value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">All departments</option>
      {departments.map(({ id, name }) => <option key={id}>{name}</option>)}
    </select>
  );
}

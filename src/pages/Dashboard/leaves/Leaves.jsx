// src/pages/Dashboard/leaves/Leaves.jsx
import { useState } from "react";
import { CalendarDays, Check, Clock3, Plus, X } from "lucide-react";
import { ConfirmDialog } from "primereact/confirmdialog";
import { toast } from "react-toastify";
import useLeaves from "../../../hooks/useLeaves";
import PageHeader from "../../../Components/common/PageHeader";
import MetricGrid from "../../../Components/common/MetricGrid";
import RecordsTable from "../../../Components/common/RecordsTable";
import EditorDialog from "../../../Components/common/EditorDialog";
import optionsFor, { employeeOptions } from '../../../Components/common/recordOptions';
import { personColumn, statusColumn } from "../../../Components/common/RecordFields";

import dayKey from "../../../Utils/calendar";

export default function Leaves() {
  const { employees, leaves, leaveTypes, balance, applyLeave, decideLeave } = useLeaves(Number(dayKey().slice(0, 4)));
  const [editing, setEditing] = useState(false);
  const [filter, setFilter] = useState("");
  const [decision, setDecision] = useState(null);
  const count = (status) => leaves.filter((row) => row.status === status).length;

  const columns = [
    personColumn(), { field: "type", header: "Leave type" }, { field: "from", header: "From" },
    { field: "to", header: "To" }, { field: "days", header: "Days" }, { field: "reason", header: "Reason" }, statusColumn,
    { header: "Actions", body: (row) => row.status === "Pending" && <div className="flex gap-1">
      <button className="icon-button" aria-label={"Approve leave for " + row.employee} title="Approve" onClick={() => setDecision({ row, status: "Approved" })}><Check size={17} /></button>
      <button className="icon-button text-red-700" aria-label={"Reject leave for " + row.employee} title="Reject" onClick={() => setDecision({ row, status: "Rejected" })}><X size={17} /></button>
    </div> },
  ];

  async function apply(values) {
    try {
      await applyLeave({ ...values, reason: values.reason.trim() });
      setFilter("");
      setEditing(false);
      toast.success("Leave request submitted");
    } catch (error) {
      toast.error(error.message);
    }
  }
  const action = decision?.status === "Approved" ? "Approve" : "Reject";

  return (
    <>
      <PageHeader title="Leave Management" description="Review requests and monitor the team's annual leave balance.">
        <button className="button" onClick={() => setEditing(true)}><Plus size={16} /> Apply leave</button>
      </PageHeader>
      <MetricGrid items={[
        ["Annual days available", balance.data?.availableDays ?? "—", CalendarDays, null, balance.error?.message || (balance.data && balance.data.daysPerYear + " days per current employee")],
        ["Pending requests", count("Pending"), Clock3, "warning"], ["Approved requests", count("Approved"), Check, "success"],
        ["Rejected requests", count("Rejected"), X, "danger"],
      ]} />
      <RecordsTable title="Leave requests" columns={columns} rows={leaves.filter((row) => !filter || row.status === filter)}
        filters={<select className="field" aria-label="Leave status" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="">All statuses</option><option>Pending</option><option>Approved</option><option>Rejected</option>
        </select>} />
      {editing && <EditorDialog title="Apply leave" onClose={() => setEditing(false)} onSave={apply}
        fields={[
          { name: "employeeId", label: "Employee", options: employeeOptions(employees) },
          { name: "type", label: "Leave type", options: optionsFor(leaveTypes.map(({ name }) => name)) },
          { name: "from", label: "From", type: "date", value: dayKey() },
          { name: "to", label: "To", type: "date", value: dayKey() },
          { name: "reason", label: "Reason", maxLength: 160 },
        ]}
        validate={({ employeeId, from, to, reason }) => {
          if (to < from) return { field: "to", message: "End date must be on or after the start date." };
          if (!reason.trim()) return { field: "reason", message: "Enter a reason for the request." };
          if (leaves.some((row) => String(row.employeeId) === employeeId && row.status !== "Rejected" && row.from <= to && row.to >= from)) {
            return { field: "from", message: "This employee already has a request overlapping these dates." };
          }
        }} />}
      {decision && <ConfirmDialog visible header={action + " leave?"} message={decision.row.employee + " · " + decision.row.type + " leave"}
        closeIcon={<X size={18} />} icon={<CalendarDays size={22} />} acceptIcon={action === "Approve" ? <Check size={16} /> : <X size={16} />}
        acceptLabel={action} rejectLabel="Cancel" acceptClassName={"button" + (action === "Reject" ? " danger" : "")}
        rejectClassName="button secondary" className="workflow-dialog" defaultFocus="reject" onHide={() => setDecision(null)}
        accept={async () => {
          try {
            await decideLeave(decision.row.id, decision.status);
            toast.success("Leave request " + decision.status.toLowerCase());
          } catch (error) {
            toast.error(error.message);
          }
        }} />}
    </>
  );
}

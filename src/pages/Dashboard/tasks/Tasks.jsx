// src/pages/Dashboard/tasks/Tasks.jsx
import { useState } from "react";
import { CircleCheck, ClipboardList, Clock3, Plus, Star } from "lucide-react";
import { ProgressBar } from "primereact/progressbar";
import { toast } from "react-toastify";
import useTasks from "../../../hooks/useTasks";
import PageHeader from "../../../Components/common/PageHeader";
import MetricGrid from "../../../Components/common/MetricGrid";
import RecordsTable from "../../../Components/common/RecordsTable";
import EditorDialog from "../../../Components/common/EditorDialog";
import StatusTag from "../../../Components/common/StatusTag";
import optionsFor, { employeeOptions } from '../../../Components/common/recordOptions';
import { personColumn, statusColumn } from "../../../Components/common/RecordFields";
import { priorities, taskStatuses } from "../../../config/hrOptions";
import dayKey from "../../../Utils/calendar";

const columns = [
  { field: "title", header: "Task" }, personColumn("assignee", "Assignee"),
  { field: "priority", header: "Priority", body: ({ priority }) => <StatusTag status={priority} /> },
  { field: "due", header: "Due date" },
  { field: "progress", header: "Progress", body: ({ progress }) => <span className="task-progress">
    <ProgressBar value={progress} showValue={false} aria-label="Task progress" /><span>{progress}%</span>
  </span> },
  statusColumn,
  { field: "rating", header: "Rating", body: ({ rating }) => rating == null ? "—" : <span className="table-rating"><Star size={15} />{rating.toFixed(1)} / 5</span> },
];

export default function Tasks() {
  const { employees, tasks, createTask } = useTasks();
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [editing, setEditing] = useState(false);
  const rated = tasks.filter((row) => row.rating != null);
  const open = tasks.filter((row) => row.status !== "Completed");

  async function addTask(values) {
    try {
      await createTask({ ...values, title: values.title.trim(), progress: Number(values.progress),
        rating: values.rating === "" ? null : Number(values.rating) });
      setPriority("");
      setStatus("");
      setEditing(false);
      toast.success("Task added");
    } catch (error) {
      toast.error(error.message);
    }
  }
  return (
    <>
      <PageHeader title="Tasks & Performance" description="Track assignments, deadlines, and performance ratings.">
        <button className="button" onClick={() => setEditing(true)}><Plus size={16} /> Add task</button>
      </PageHeader>
      <MetricGrid items={[
        ["Open tasks", open.length, ClipboardList], ["Completed", tasks.length - open.length, CircleCheck, "success"],
        ["Overdue", open.filter((row) => row.due < dayKey()).length, Clock3, "danger"],
        ["Average rating", rated.length ? (rated.reduce((sum, row) => sum + row.rating, 0) / rated.length).toFixed(1) + " / 5" : "—", Star, "warning"],
      ]} />
      <RecordsTable title="Tasks" rows={tasks.filter((row) => (!status || row.status === status) && (!priority || row.priority === priority))}
        columns={columns} filters={<>
          <select className="field" aria-label="Task status" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">All statuses</option>{taskStatuses.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select className="field" aria-label="Priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="">All priorities</option>{priorities.map((item) => <option key={item}>{item}</option>)}
          </select>
        </>} />
      {editing && <EditorDialog title="Add task" onClose={() => setEditing(false)} onSave={addTask} fields={[
        { name: "title", label: "Task title", maxLength: 100 },
        { name: "employeeId", label: "Assignee", options: employeeOptions(employees) },
        { name: "priority", label: "Priority", options: optionsFor(priorities), value: "Medium" },
        { name: "due", label: "Due date", type: "date", value: dayKey() },
        { name: "status", label: "Status", options: optionsFor(taskStatuses), value: "Pending" },
        { name: "progress", label: "Progress (%)", type: "number", value: 0, min: 0, max: 100 },
        { name: "rating", label: "Rating (optional)", type: "number", required: false, min: 1, max: 5, step: 0.5 },
      ]} validate={({ title, status, progress }) => {
        if (!title.trim()) return { field: "title", message: "Enter a task title." };
        if (status !== "Completed" && Number(progress) === 100) return { field: "progress", message: "Set the status to Completed for 100% progress." };
      }} />}
    </>
  );
}

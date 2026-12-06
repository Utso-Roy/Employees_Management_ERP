// src/pages/Dashboard/employees/Employees.jsx
import PageHeader from '../../../Components/common/PageHeader';
import useEmployees from '../../../hooks/useEmployees';
import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle, CalendarOff, CheckCircle2, ChevronDown, Download, Filter,
  LayoutGrid, List, Search, Trash2, UserCheck, UserPlus, Users, X, XCircle,
} from "lucide-react";
import { Button } from "primereact/button";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import EmployeeCard, { EmployeeEmpty } from "./EmployeeCard";
import EmployeeDialog from "./EmployeeDialog";
import EmployeeDrawer from "./EmployeeDrawer";
import EmployeeTable from "./EmployeeTable";
import StatCard from "./StatCard";
import { employeeStatuses } from "../../../config/hrOptions";

export default function Employees() {
  const { employees, departments, saveEmployee, removeEmployees } = useEmployees();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(null);
  const [status, setStatus] = useState(null);
  const [view, setView] = useState("list");
  const [selection, setSelection] = useState([]);
  const [page, setPage] = useState({ first: 0, rows: 10 });
  const [editor, setEditor] = useState(null);
  const [details, setDetails] = useState(null);
  const [pendingDelete, setPendingDelete] = useState([]);

  const table = useRef(null);
  const toast = useRef(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return employees.filter((employee) =>
      (!department || employee.department === department) &&
      (!status || employee.status === status) &&
      [employee.name, String(employee.employeeCode ?? employee.id), employee.email, employee.department, employee.status, employee.designation, employee.phone].some((value) => value.toLowerCase().includes(query))
    );
  }, [employees, search, department, status]);

  const stats = useMemo(() => {
    const now = new Date();
    return [
      { title: "Total Employees", value: employees.length, hint: "Across all departments", icon: Users, tone: "default" },
      { title: "Active", value: employees.filter(({ status }) => status === "Active").length, hint: "Currently active", icon: UserCheck, tone: "success" },
      { title: "On Leave", value: employees.filter(({ status }) => status === "On Leave").length, hint: "Currently away", icon: CalendarOff, tone: "warning" },
      {
        title: "New Hires This Month",
        value: employees.filter(({ joinDate }) =>
          joinDate.getFullYear() === now.getFullYear() && joinDate.getMonth() === now.getMonth() && joinDate <= now
        ).length,
        hint: "Joined this calendar month", icon: UserPlus, tone: "default",
      },
    ];
  }, [employees]);

  function notify(severity, summary, detail) {
    const Icon = severity === "error" ? XCircle : CheckCircle2;
    toast.current?.show({
      severity, summary, detail, life: 3500,
      icon: <Icon size={20} aria-hidden="true" />,
      closeIcon: <X size={16} aria-hidden="true" />,
    });
  }

  function exportEmployees() {
    try {
      table.current.exportCSV();
    } catch {
      notify("error", "Export failed", "The employee CSV could not be downloaded.");
    }
  }

  function resetResults() {
    setPage((previous) => ({ ...previous, first: 0 }));
    setSelection([]);
  }

  async function save(values) {
    try {
      await saveEmployee(values);
      notify("success", editor.employee ? "Employee updated" : "Employee added", values.name);
      setEditor(null);
      resetResults();
    } catch (error) {
      notify("error", "Could not save employee", error.message);
    }
  }

  async function deleteEmployees() {
    const selected = pendingDelete;
    try {
      await removeEmployees(selected.map(({ id }) => id));
      resetResults();
      notify("success", selected.length === 1 ? "Employee deleted" : "Employees deleted",
        selected.length === 1 ? selected[0].name : selected.length + " employees removed.");
    } catch (error) {
      notify("error", "Could not delete employees", error.message);
    }
  }
  const actions = {
    onView: setDetails,
    onEdit: (employee) => setEditor({ employee }),
    onDelete: (employee) => setPendingDelete([employee]),
  };

  const filterIcon = <ChevronDown size={16} aria-hidden="true" />;
  const clearIcon = <X size={16} aria-hidden="true" />;
  const showTable = view === "list";

  return (
    <section aria-label="Employees">
      <PageHeader title="Employees" description="Manage your team, employee records, and staff status.">
        <Button label="Add employee" icon={<UserPlus size={16} aria-hidden="true" />} className="button"
          onClick={() => setEditor({ employee: null })} />
      </PageHeader>

      <div className="metrics-grid">
        {stats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <div className="relative min-w-0 flex-[1_1_15rem]">
          <Search size={16} className="pointer-events-none absolute top-1/2 left-3 z-1 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <InputText type="search" value={search} onChange={(event) => { setSearch(event.target.value); resetResults(); }}
            aria-label="Search by name, ID, or email" placeholder="Search name, ID, or email"
            style={{ width: "100%", paddingLeft: "2.25rem" }} className="field" />
        </div>
        <div className="flex min-w-0 flex-[1_1_18rem] flex-wrap items-center gap-2 xl:flex-none" role="group" aria-label="Employee filters">
          <Filter size={16} className="shrink-0 text-slate-500" aria-hidden="true" />
          <Dropdown value={department} options={departments.map(({ name }) => name)} showClear aria-label="Department" placeholder="Department"
            className="min-w-0 flex-1" dropdownIcon={filterIcon} clearIcon={clearIcon}
            onChange={(event) => { setDepartment(event.value); resetResults(); }} />
          <Dropdown value={status} options={employeeStatuses} showClear aria-label="Status" placeholder="Status"
            className="min-w-0 flex-1" dropdownIcon={filterIcon} clearIcon={clearIcon}
            onChange={(event) => { setStatus(event.value); resetResults(); }} />
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          {selection.length > 0 && (
            <Button label={`Delete (${selection.length})`} icon={<Trash2 size={16} aria-hidden="true" />}
              className="button danger" onClick={() => setPendingDelete(selection)} />
          )}
          <Button label="Export CSV" icon={<Download size={16} aria-hidden="true" />} className="button secondary"
            disabled={!filtered.length} onClick={exportEmployees} />
          <div className="flex rounded-lg border border-slate-200 bg-slate-50" role="group" aria-label="Employee view">
            {[["list", "List view", List], ["grid", "Grid view", LayoutGrid]].map((item) => {
              const [mode, label, Icon] = item;
              return (
                <button key={mode} type="button" aria-label={label} aria-pressed={view === mode} title={label}
                  onClick={() => setView(mode)}
                  className="icon-button aria-pressed:bg-indigo-100 aria-pressed:text-indigo-700">
                  <Icon size={16} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Keep the table available for CSV export in grid view. */}
      <div hidden={!showTable}>
        <EmployeeTable tableRef={table} employees={filtered} selection={selection} onSelectionChange={setSelection}
          page={page} onPage={({ first, rows }) => setPage({ first, rows })} {...actions} />
      </div>
      {view === "grid" && !filtered.length && (
        <div className="rounded-xl border border-slate-200 bg-white"><EmployeeEmpty /></div>
      )}
      {view === "grid" && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((employee) => <EmployeeCard key={employee.id} employee={employee} {...actions} />)}
        </div>
      )}

      {editor && <EmployeeDialog employee={editor.employee} employees={employees} onSave={save} departments={departments.map(({ name }) => name)} onClose={() => setEditor(null)} />}
      <EmployeeDrawer employee={details} onClose={() => setDetails(null)} />
      <ConfirmDialog visible={pendingDelete.length > 0} onHide={() => setPendingDelete([])}
        header={pendingDelete.length > 1 ? "Delete selected employees?" : "Delete employee?"}
        message={pendingDelete.length > 1
          ? `Remove ${pendingDelete.length} selected employee records?`
          : `Remove ${pendingDelete[0]?.name ?? "this employee"} from the directory?`}
        icon={<AlertTriangle size={22} className="shrink-0 text-amber-600" aria-hidden="true" />}
        closeIcon={clearIcon} acceptIcon={<Trash2 size={16} aria-hidden="true" />}
        acceptLabel="Delete" rejectLabel="Cancel" acceptClassName="button danger" rejectClassName="button secondary"
        className="workflow-dialog" defaultFocus="reject" accept={deleteEmployees} />

      <Toast ref={toast} />
    </section>
  );
}

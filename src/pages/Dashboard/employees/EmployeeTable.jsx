// src/pages/Dashboard/employees/EmployeeTable.jsx
import safeCsv from '../../../Components/common/csv';
import { paginatorTemplate, sortIcon } from "../../../Components/common/RecordsTable";
import { Check } from "lucide-react";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";

import { EmployeeActions, EmployeeAvatar, EmployeeEmpty, EmployeeStatus } from "./EmployeeCard";
import { formatJoinDate } from "../../../Utils/hrFormat";

function exportField({ data, field }) {
  return safeCsv(field === "joinDate" ? formatJoinDate(data) : data);
}

export default function EmployeeTable({ tableRef, employees, selection, onSelectionChange, page, onPage, ...actions }) {
  return (
    <DataTable ref={tableRef} value={employees} dataKey="id" selection={selection}
      onSelectionChange={(event) => onSelectionChange(event.value)} selectionMode="checkbox"
      checkIcon={<Check size={16} aria-hidden="true" />}
      sortIcon={sortIcon}
      paginator first={page.first} rows={page.rows} onPage={onPage} rowsPerPageOptions={[5, 10, 25, 50]}
      paginatorTemplate={paginatorTemplate} currentPageReportTemplate="{first}–{last} of {totalRecords}"
      stripedRows scrollable size="small" tableStyle={{ minWidth: "65rem" }}
      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
      emptyMessage={<EmployeeEmpty />} exportFilename="employees" exportFunction={exportField}>
      <Column exportable={false} selectionMode="multiple" headerStyle={{ width: "3rem" }} />
      <Column field="name" header="Employee" sortable body={(employee) => (
        <div className="flex min-w-44 items-center gap-3">
          <EmployeeAvatar name={employee.name} />
          <div className="min-w-0 wrap-break-word">
            <div className="font-semibold text-slate-900">{employee.name}</div>
            <div className="text-xs text-slate-600">{employee.email}</div>
          </div>
        </div>
      )} />
      <Column field="employeeCode" header="ID" sortable bodyClassName="whitespace-nowrap" />
      <Column field="department" header="Department" sortable />
      <Column field="designation" header="Designation" sortable />
      <Column field="phone" header="Phone" sortable bodyClassName="whitespace-nowrap" />
      <Column field="joinDate" header="Joined" sortable body={(employee) => formatJoinDate(employee.joinDate)} bodyClassName="whitespace-nowrap" />
      <Column field="status" header="Status" sortable body={(employee) => <EmployeeStatus status={employee.status} />} />
      <Column exportable={false} header="Actions" body={(employee) => <EmployeeActions employee={employee} {...actions} />} />
    </DataTable>
  );
}

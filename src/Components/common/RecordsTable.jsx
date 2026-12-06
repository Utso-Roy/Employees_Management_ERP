// src/Components/common/RecordsTable.jsx
import { cloneElement, useRef, useState } from "react";
import { ArrowDown, ArrowDownUp, ArrowUp, ChevronDown, ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Dropdown } from "primereact/dropdown";
import safeCsv from './csv';
import EmptyState from "./EmptyState";

// Shared with the employee directory table.
// eslint-disable-next-line react-refresh/only-export-components
export const paginatorTemplate = {
  layout: "PrevPageLink CurrentPageReport NextPageLink RowsPerPageDropdown",
  PrevPageLink: ({ element }) => cloneElement(element, undefined, <ChevronLeft size={16} aria-hidden="true" />),
  NextPageLink: ({ element }) => cloneElement(element, undefined, <ChevronRight size={16} aria-hidden="true" />),
  RowsPerPageDropdown: ({ value, options, onChange }) => (
    <Dropdown value={value} options={options} onChange={onChange} aria-label="Rows per page" dropdownIcon={<ChevronDown size={16} />} />
  ),
};

// eslint-disable-next-line react-refresh/only-export-components
export function sortIcon({ sortOrder, iconProps }) {
  const Icon = sortOrder === 1 ? ArrowUp : sortOrder === -1 ? ArrowDown : ArrowDownUp;
  return <Icon className={iconProps?.className} size={15} aria-hidden="true" />;
}

export default function RecordsTable({ title, rows, columns, filters }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState({ first: 0, rows: 10 });
  const table = useRef(null);
  const filtered = rows.filter((row) => columns.some(({ field }) =>
    field && String(row[field] ?? "").toLowerCase().includes(search.trim().toLowerCase())
  ));
  const first = Math.min(page.first, Math.max(0, Math.ceil(filtered.length / page.rows) - 1) * page.rows);

  return (
    <section className="panel hr-table">
      <div className="hr-table-header">
        <h2 className="section-heading">{title} <span className="record-count">{filtered.length}</span></h2>
        <div className="hr-toolbar">
          <label className="hr-search"><Search size={16} aria-hidden="true" />
            <input type="search" className="field" value={search} onChange={(event) => {
              setSearch(event.target.value);
              setPage({ ...page, first: 0 });
            }} aria-label={"Search " + title.toLowerCase()} placeholder="Search records…" />
          </label>
          {filters}
          <button type="button" className="button secondary" disabled={!filtered.length} onClick={() => table.current.exportCSV()}>
            <Download size={16} aria-hidden="true" /> Export CSV
          </button>
        </div>
      </div>
      <div className="table-region">
        <DataTable ref={table} value={filtered} dataKey="id" paginator first={first} rows={page.rows}
          onPage={({ first, rows }) => setPage({ first, rows })} rowsPerPageOptions={[5, 10, 25, 50]}
          paginatorTemplate={paginatorTemplate} currentPageReportTemplate="{first}–{last} of {totalRecords}"
          stripedRows scrollable sortIcon={sortIcon} emptyMessage={<EmptyState />}
          exportFilename={title.toLowerCase().replaceAll(" ", "-")} exportFunction={({ data }) => safeCsv(data)}>
          {columns.map((column) => <Column key={column.field || column.header} sortable={Boolean(column.field)} exportable={Boolean(column.field)} {...column} />)}
        </DataTable>
      </div>
    </section>
  );
}

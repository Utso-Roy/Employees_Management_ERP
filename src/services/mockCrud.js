// src/services/mockCrud.js
import { delay, failure, list, readRows, requireRow, single, writeRows } from "./mockStore";

export default function mockCrud(module, { prepare = (row) => row, matches = () => true, id = () => crypto.randomUUID(), unique } = {}) {
  return {
    async getAll(params = {}, accountId) {
      await delay();
      const search = String(params.search ?? "").trim().toLowerCase();
      const rows = readRows(module, accountId).filter((row) => matches(row, params) &&
        (!search || Object.values(row).some((value) => value != null && typeof value !== "object" && String(value).toLowerCase().includes(search))));
      return list(rows, params);
    },
    async getById(id, accountId) {
      await delay();
      return single(requireRow(module, id, accountId));
    },
    async create(payload, accountId) {
      await delay();
      const rows = readRows(module, accountId);
      const row = prepare({ ...structuredClone(payload), id: id(payload) }, accountId);
      if (unique && rows.some((other) => unique(other, row))) {
        throw failure(409, "CONFLICT", "A matching record already exists.");
      }
      writeRows(module, [row, ...rows], accountId);
      return single(row);
    },
    async update(id, payload, accountId) {
      await delay();
      const existing = requireRow(module, id, accountId);
      const row = prepare({ ...existing, ...structuredClone(payload), id: existing.id }, accountId);
      const rows = readRows(module, accountId);
      if (unique && rows.some((other) => other !== existing && unique(other, row))) {
        throw failure(409, "CONFLICT", "A matching record already exists.");
      }
      writeRows(module, rows.map((other) => other === existing ? row : other), accountId);
      return single(row);
    },
    async remove(id, accountId) {
      await delay();
      const row = requireRow(module, id, accountId);
      writeRows(module, readRows(module, accountId).filter((other) => other !== row), accountId);
      return single({ id: row.id, deleted: true });
    },
  };
}

export function matchesFields(row, params, fields) {
  return fields.every((field) => params[field] == null || params[field] === "" || String(row[field]) === String(params[field]));
}

export function withEmployee(row, accountId, field = "employee") {
  const employee = requireRow("employees", row.employeeId, accountId);
  return { ...row, [field]: employee.name, department: employee.department };
}

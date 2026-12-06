// src/services/mockStore.js
import employees from "../data/employees";
import attendance from "../data/attendance";
import leaves from "../data/leaves";
import payroll from "../data/payroll";
import tasks from "../data/tasks";
import activity from "../data/overview";
import reports from "../data/reports";

const seed = { employees, attendance, leaves, payroll, tasks, activity, reports };
const accounts = new Map();
const defaultScope = Symbol("standalone mocks");

export function delay() {
  return new Promise((resolve) => setTimeout(resolve, 120));
}

function accountChanges(accountId) {
  const scope = accountId ?? defaultScope;
  if (!accounts.has(scope)) {
    let changes = {};
    if (accountId != null) {
      try {
        changes = JSON.parse(localStorage.getItem("peopleops:v1:" + accountId), (key, value) =>
          key === "joinDate" && value ? new Date(value) : value) || {};
      } catch { /* Mock records are still available if storage is blocked. */ }
    }
    accounts.set(scope, changes);
  }
  return accounts.get(scope);
}

export function readRows(module, accountId) {
  return accountChanges(accountId)[module] ?? seed[module];
}

export function writeRows(module, rows, accountId) {
  const changes = accountChanges(accountId);
  changes[module] = rows;
  if (accountId != null) {
    try { localStorage.setItem("peopleops:v1:" + accountId, JSON.stringify(changes)); }
    catch { /* Changes remain available in memory for this session. */ }
  }
}

export function failure(status, code, message) {
  return Object.assign(new Error(message), { status, code });
}

export function requireRow(module, id, accountId) {
  const row = readRows(module, accountId).find((item) => String(item.id) === String(id));
  if (!row) throw failure(404, "NOT_FOUND", "Record not found.");
  return row;
}

export function single(row) {
  return { data: structuredClone(row) };
}

export function list(rows, { page = 1, limit = 50 } = {}) {
  const current = Math.max(1, Math.floor(Number(page)) || 1);
  const size = Math.min(100, Math.max(1, Math.floor(Number(limit)) || 50));
  const start = (current - 1) * size;
  return { data: structuredClone(rows.slice(start, start + size)), meta: { page: current, limit: size, total: rows.length } };
}

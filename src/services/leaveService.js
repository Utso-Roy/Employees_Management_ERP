// src/services/leaveService.js
/**
 * TABLE: leave_requests, leave_types, leave_balances (see src/database/schema.sql)
 * Endpoint: GET /api/leaves
 * DB columns: employee_id, leave_type_id, from_date, to_date, days, reason, status, approved_by
 * Frontend fields: employeeId, leaveTypeId, type, from, to, days, reason, status, approvedBy
 * বাংলা: এই ফাইল ছুটির আবেদন, অনুমোদন ও অবশিষ্ট ছুটির হিসাব দেখায়।
 */
import mockCrud, { matchesFields, withEmployee } from "./mockCrud";
import { delay, failure, list, readRows, requireRow, single, writeRows } from "./mockStore";
import { annualLeaveDays, leaveTypes } from "../config/hrOptions";
import { inclusiveDays } from "../Utils/calendar";

const typeRows = leaveTypes.map((name, index) => ({ id: index + 1, name, daysPerYear: name === "Annual" ? annualLeaveDays : null }));

function prepare(row, accountId) {
  const type = typeRows.find(({ id, name }) => row.leaveTypeId != null ? String(id) === String(row.leaveTypeId) : name === row.type);
  if (!type) throw failure(422, "VALIDATION_ERROR", "Choose a valid leave type.");
  if (!row.from || !row.to || row.to < row.from) throw failure(422, "VALIDATION_ERROR", "Enter a valid leave date range.");
  return withEmployee({ ...row, leaveTypeId: type.id, type: type.name, days: inclusiveDays(row.from, row.to),
    status: row.status ?? "Pending" }, accountId);
}

const mock = mockCrud("leaves", {
  prepare,
  matches: (row, params) => matchesFields(row, params, ["employeeId", "department", "status"]) &&
    (!params.from || row.to >= params.from) && (!params.to || row.from <= params.to),
  unique: (a, b) => String(a.employeeId) === String(b.employeeId) &&
    a.status !== "Rejected" && b.status !== "Rejected" && a.from <= b.to && a.to >= b.from,
});

async function decide(id, status, accountId) {
  await delay();
  const current = requireRow("leaves", id, accountId);
  if (current.status !== "Pending") throw failure(409, "CONFLICT", "This request has already been reviewed.");
  const result = { ...current, status };
  writeRows("leaves", readRows("leaves", accountId).map((row) => row === current ? result : row), accountId);
  return single(result);
}

// BACKEND: list records.
// return fromApiList((await apiClient.get("/leaves", { params: toApiQuery(params, leaveMapper) })).data, leaveMapper);
export async function getAll(params = {}, accountId) {
  return mock.getAll(params, accountId);
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/leaves" + "/" + encodeURIComponent(id))).data, leaveMapper);
export async function getById(id, accountId) {
  return mock.getById(id, accountId);
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/leaves", leaveMapper.toApi(payload))).data, leaveMapper);
export async function create(payload, accountId) {
  return mock.create(payload, accountId);
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/leaves" + "/" + encodeURIComponent(id), leaveMapper.toApi(payload))).data, leaveMapper);
export async function update(id, payload, accountId) {
  return mock.update(id, payload, accountId);
}


// BACKEND: delete a record.
// return (await apiClient.delete("/leaves" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}

// BACKEND: approve a pending request and debit its leave balance atomically.
// return fromApiSingle((await apiClient.post("/leaves/" + encodeURIComponent(id) + "/approve")).data, leaveMapper);
export async function approveLeave(id, accountId) {
  return decide(id, "Approved", accountId);
}

// BACKEND: reject a pending request.
// return fromApiSingle((await apiClient.post("/leaves/" + encodeURIComponent(id) + "/reject")).data, leaveMapper);
export async function rejectLeave(id, accountId) {
  return decide(id, "Rejected", accountId);
}

// BACKEND: read available leave types.
// return fromApiList((await apiClient.get("/leaves/types", { params })).data, leaveTypeMapper);
export async function getLeaveTypes(params) {
  await delay();
  return list(typeRows, params);
}

// BACKEND: read annual entitlement and usage from leave_balances.
// return fromApiSingle((await apiClient.get("/leaves/balances/summary", { params })).data, leaveBalanceMapper);
export async function getBalanceSummary(params = {}, accountId) {
  await delay();
  const year = params.year ?? new Date().getFullYear();
  const yearStart = year + "-01-01";
  const yearEnd = year + "-12-31";
  const annual = typeRows.find(({ name }) => name === "Annual");
  const usage = new Map();
  for (const row of readRows("leaves", accountId)) {
    if (row.type !== annual.name || row.status !== "Approved" || row.to < yearStart || row.from > yearEnd) continue;
    const used = inclusiveDays(row.from > yearStart ? row.from : yearStart, row.to < yearEnd ? row.to : yearEnd);
    usage.set(row.employeeId, (usage.get(row.employeeId) ?? 0) + used);
  }

  const active = readRows("employees", accountId).filter(({ status }) => status !== "Inactive");
  const daysPerYear = annual.daysPerYear;
  const totalDays = active.length * daysPerYear;
  const usedDays = active.reduce((sum, { id }) => sum + (usage.get(id) ?? 0), 0);
  const availableDays = active.reduce((sum, { id }) => sum + Math.max(0, daysPerYear - (usage.get(id) ?? 0)), 0);
  return single({ year: Number(year), daysPerYear, totalDays, usedDays, availableDays });
}

// src/services/reportService.js
/**
 * TABLE: attendance, payroll, leave_requests, tasks (aggregated reports) (see src/database/schema.sql)
 * Endpoint: GET /api/reports
 * DB columns: date, month, year, from_date, to_date, due_date, net_salary, status
 * Frontend fields: id, title, description, count, data [{ name, value }]
 * বাংলা: এই ফাইল বিভিন্ন বিভাগের তথ্য একসঙ্গে করে রিপোর্ট তৈরি করে।
 */
import mockCrud from "./mockCrud";
import { delay, list, readRows, requireRow, single } from "./mockStore";
import { inclusiveDays } from "../Utils/calendar";

const mock = mockCrud("reports", { id: (payload) => payload.id ?? crypto.randomUUID() });

function summarize(definition, { from, to, department }, accountId) {
  const { id, title, description, dateField, labels, source = id } = definition;
  const rows = (!from || !to || from <= to) ? readRows(source, accountId).filter((row) =>
    (!department || row.department === department) &&
    (!from || (source === "leaves" ? row.to : row[dateField]) >= from) && (!to || row[dateField] <= to)) : [];
  const data = rows.length ? labels.map((name) => ({
    name, value: rows.filter((row) => row.status === name).reduce((total, row) => {
      if (source === "payroll") return total + row.net;
      if (source === "leaves") return total + inclusiveDays(from > row.from ? from : row.from, to && to < row.to ? to : row.to);
      return total + 1;
    }, 0),
  })) : [];
  return { id, source, title, description, count: rows.length, data };
}

// BACKEND: list records.
// return fromApiList((await apiClient.get("/reports", { params })).data, reportMapper);
export async function getAll(params = {}, accountId) {
  await delay();
  const reports = readRows("reports", accountId).map((row) => summarize(row, params, accountId));
  return list(reports, params);
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/reports" + "/" + encodeURIComponent(id))).data, reportMapper);
export async function getById(id, accountId) {
  await delay();
  return single(summarize(requireRow("reports", id, accountId), {}, accountId));
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/reports", reportMapper.toApi(payload))).data, reportMapper);
export async function create(payload, accountId) {
  const source = requireRow("reports", payload.source, accountId);
  const { data } = await mock.create({ title: payload.title, description: payload.description, source: source.source ?? source.id,
    dateField: source.dateField, labels: source.labels }, accountId);
  return single(summarize(data, {}, accountId));
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/reports" + "/" + encodeURIComponent(id), reportMapper.toApi(payload))).data, reportMapper);
export async function update(id, payload, accountId) {
  const changes = Object.fromEntries(Object.entries(payload).filter(([key]) => key === "title" || key === "description"));
  const { data } = await mock.update(id, changes, accountId);
  return single(summarize(data, {}, accountId));
}


// BACKEND: delete a record.
// return (await apiClient.delete("/reports" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}


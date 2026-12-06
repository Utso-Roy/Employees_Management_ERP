// src/services/dashboardService.js
/**
 * TABLE: employees, attendance, leave_requests, tasks (dashboard queries) (see src/database/schema.sql)
 * Endpoint: GET /api/dashboard/activity
 * DB columns: employee_id, join_date, date, from_date, to_date, due_date, status
 * Frontend fields: activity { id, employee, detail, date, timestamp, type }, summary and chart series
 * বাংলা: এই ফাইল ড্যাশবোর্ডের সংখ্যা, চার্ট ও সাম্প্রতিক কার্যক্রম আনে।
 */
import mockCrud, { matchesFields } from "./mockCrud";
import { readRows, single } from "./mockStore";
import { getDepartments } from "./employeeService";
import dayKey from "../Utils/calendar";

const mock = mockCrud("activity", { matches: (row, params) => matchesFields(row, params, ["type"]) });

function dateAt(date, offset) {
  const [year, month, day] = date.split("-").map(Number);
  return dayKey(new Date(year, month - 1, day + offset));
}

// BACKEND: list records.
// return fromApiList((await apiClient.get("/dashboard/activity", { params })).data, dashboardMapper);
export async function getAll(params = {}, accountId) {
  return mock.getAll(params, accountId);
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/dashboard/activity" + "/" + encodeURIComponent(id))).data, dashboardMapper);
export async function getById(id, accountId) {
  return mock.getById(id, accountId);
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/dashboard/activity", dashboardMapper.toApi(payload))).data, dashboardMapper);
export async function create(payload, accountId) {
  return mock.create(payload, accountId);
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/dashboard/activity" + "/" + encodeURIComponent(id), dashboardMapper.toApi(payload))).data, dashboardMapper);
export async function update(id, payload, accountId) {
  return mock.update(id, payload, accountId);
}


// BACKEND: delete a record.
// return (await apiClient.delete("/dashboard/activity" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}

// BACKEND: read the overview metrics, charts and recent rows.
// return fromApiSingle((await apiClient.get("/dashboard/summary", { params })).data, dashboardSummaryMapper);
export async function getSummary(params = {}, accountId) {
  const { data: departments } = await getDepartments();
  const days = Math.min(90, Math.max(1, Math.floor(Number(params.days)) || 7));
  const today = params.date || dayKey();
  const employees = readRows("employees", accountId);
  const attendance = readRows("attendance", accountId);
  const leaves = readRows("leaves", accountId);
  const tasks = readRows("tasks", accountId);
  const present = (date) => attendance.filter((row) => row.date === date && ["Present", "Late", "Half Day"].includes(row.status)).length;
  const onLeave = new Set([
    ...employees.filter((row) => row.status === "On Leave").map((row) => row.id),
    ...leaves.filter((row) => row.status === "Approved" && row.from <= today && row.to >= today).map((row) => row.employeeId),
  ]).size;
  return single({
    totalEmployees: employees.length,
    presentToday: present(today),
    onLeave,
    openTasks: tasks.filter((row) => row.status !== "Completed").length,
    trend: Array.from({ length: days }, (_, index) => {
      const date = dateAt(today, index - days + 1);
      return { name: date.slice(5), value: present(date) };
    }),
    distribution: departments.map(({ name }) => ({ name: name === "Human Resources" ? "HR" : name,
      value: employees.filter((row) => row.department === name).length })),
    newHires: [...employees].sort((a, b) => b.joinDate - a.joinDate).slice(0, 5)
      .map((row) => ({ ...row, joined: dayKey(row.joinDate) })),
    pending: leaves.filter((row) => row.status === "Pending"),
    activity: [...readRows("activity", accountId)].sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, 6),
  });
}

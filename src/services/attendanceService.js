// src/services/attendanceService.js
/**
 * TABLE: attendance (see src/database/schema.sql)
 * Endpoint: GET /api/attendance
 * DB columns: employee_id, date, check_in, check_out, work_hours, status
 * Frontend fields: employeeId, date, checkIn, checkOut, hours, status, employee, department
 * বাংলা: এই ফাইল কর্মীদের হাজিরা ও কাজের সময় পরিচালনা করে।
 */
import mockCrud, { matchesFields, withEmployee } from "./mockCrud";
import { delay, readRows, single, writeRows } from "./mockStore";

function minutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function prepare(row, accountId) {
  const checkIn = row.status === "Absent" ? "" : row.checkIn || "";
  const checkOut = row.status === "Absent" ? "" : row.checkOut || "";
  return withEmployee({ ...row, checkIn, checkOut, hours: checkIn && checkOut ? (minutes(checkOut) - minutes(checkIn)) / 60 : 0 }, accountId);
}

const mock = mockCrud("attendance", {
  prepare,
  matches: (row, params) => matchesFields(row, params, ["employeeId", "date", "department", "status"]) &&
    (!params.month || row.date.startsWith(params.month + "-")),
  unique: (first, second) => String(first.employeeId) === String(second.employeeId) && first.date === second.date,
});

// BACKEND: list records.
// return fromApiList((await apiClient.get("/attendance", { params: toApiQuery(params, attendanceMapper) })).data, attendanceMapper);
export async function getAll(params = {}, accountId) {
  return mock.getAll(params, accountId);
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/attendance" + "/" + encodeURIComponent(id))).data, attendanceMapper);
export async function getById(id, accountId) {
  return mock.getById(id, accountId);
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/attendance", attendanceMapper.toApi(payload))).data, attendanceMapper);
export async function create(payload, accountId) {
  return mock.create(payload, accountId);
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/attendance" + "/" + encodeURIComponent(id), attendanceMapper.toApi(payload))).data, attendanceMapper);
export async function update(id, payload, accountId) {
  return mock.update(id, payload, accountId);
}


// BACKEND: delete a record.
// return (await apiClient.delete("/attendance" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}

// BACKEND: insert or update the record at the employee/date unique key.
// return fromApiSingle((await apiClient.put("/attendance/mark", attendanceMapper.toApi(payload))).data, attendanceMapper);
export async function markAttendance(payload, accountId) {
  await delay();
  const rows = readRows("attendance", accountId);
  const previous = rows.find((row) => String(row.employeeId) === String(payload.employeeId) && row.date === payload.date);
  const row = prepare({ ...previous, ...payload, id: previous?.id ?? crypto.randomUUID() }, accountId);
  writeRows("attendance", [row, ...rows.filter((item) => item !== previous)], accountId);
  return single(row);
}

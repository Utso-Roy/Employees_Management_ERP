// src/services/employeeService.js
/**
 * TABLE: employees (see src/database/schema.sql)
 * Endpoint: GET /api/employees
 * DB columns: employee_code, name, email, phone, department_id, designation_id, join_date, salary, status, photo_url, address
 * Frontend fields: id, employeeCode, name, email, phone, departmentId, designationId, joinDate, salary, status, photoUrl, address
 * বাংলা: এই ফাইল কর্মীদের তথ্য পড়ে, যোগ করে, আপডেট করে ও সরায়।
 */
import { departments } from "../data/employees";
import { emptyAttendance } from "../Utils/hrFormat";
import { delay, failure, list, readRows, single, writeRows } from "./mockStore";
import mockCrud, { matchesFields } from "./mockCrud";

const departmentRows = departments.map((name, index) => ({ id: index + 1, name, description: "" }));

function prepare(row) {
  const lookup = departmentRows.find(({ id, name }) => row.department ? name === row.department : String(id) === String(row.departmentId));
  return { ...row, employeeCode: row.employeeCode ?? row.id, departmentId: lookup?.id ?? row.departmentId,
    department: lookup?.name ?? row.department, attendance: row.attendance ?? { ...emptyAttendance } };
}

const mock = mockCrud("employees", {
  id: () => "EMP-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
  prepare,
  matches: (row, params) => matchesFields(prepare(row), params, ["department", "departmentId", "status"]),
  unique: (first, second) => first.email?.toLowerCase() === second.email?.toLowerCase(),
});

// BACKEND: list records.
// return fromApiList((await apiClient.get("/employees", { params: toApiQuery(params, employeeMapper) })).data, employeeMapper);
export async function getAll(params = {}, accountId) {
  const response = await mock.getAll(params, accountId);
  return { ...response, data: response.data.map(prepare) };
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/employees" + "/" + encodeURIComponent(id))).data, employeeMapper);
export async function getById(id, accountId) {
  const { data } = await mock.getById(id, accountId);
  return single(prepare(data));
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/employees", employeeMapper.toApi(payload))).data, employeeMapper);
export async function create(payload, accountId) {
  return mock.create(payload, accountId);
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/employees" + "/" + encodeURIComponent(id), employeeMapper.toApi(payload))).data, employeeMapper);
export async function update(id, payload, accountId) {
  return mock.update(id, payload, accountId);
}


// BACKEND: delete a record.
// return (await apiClient.delete("/employees" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}

// BACKEND: read department lookup records.
// return fromApiList((await apiClient.get("/departments", { params })).data, departmentMapper);
export async function getDepartments(params) {
  await delay();
  return list(departmentRows, params);
}

// BACKEND: delete selected directory entries in one transaction.
// return (await apiClient.post("/employees/bulk-delete", { ids })).data;
export async function removeMany(ids, accountId) {
  await delay();
  const keys = new Set(ids.map(String));
  const rows = readRows("employees", accountId);
  const removed = rows.filter(({ id }) => keys.has(String(id)));
  if (removed.length !== keys.size) throw failure(404, "NOT_FOUND", "One or more employees could not be found.");
  writeRows("employees", rows.filter(({ id }) => !keys.has(String(id))), accountId);
  return single({ ids: removed.map(({ id }) => id), deleted: true });
}

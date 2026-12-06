// src/services/payrollService.js
/**
 * TABLE: payroll (see src/database/schema.sql)
 * Endpoint: GET /api/payroll
 * DB columns: employee_id, month, year, basic_salary, allowances, deductions, net_salary, status, paid_at
 * Frontend fields: employeeId, month, date, basic, allowances, deductions, net, status, paidAt
 * বাংলা: এই ফাইল বেতনের রেকর্ড ও পে-স্লিপের তথ্য আনে।
 */
import mockCrud, { matchesFields, withEmployee } from "./mockCrud";

const mock = mockCrud("payroll", {
  prepare: (row, accountId) => {
    const basic = Number(row.basic);
    const allowances = Number(row.allowances ?? 0);
    const deductions = Number(row.deductions ?? 0);
    return withEmployee({ ...row, basic, allowances, deductions, net: Math.round((basic + allowances - deductions) * 100) / 100,
      date: row.month + "-01", status: row.status ?? "Pending" }, accountId);
  },
  matches: (row, params) => matchesFields(row, params, ["employeeId", "month", "department", "status"]),
  unique: (a, b) => String(a.employeeId) === String(b.employeeId) && a.month === b.month,
});

// BACKEND: list records.
// return fromApiList((await apiClient.get("/payroll", { params: toApiQuery(params, payrollMapper) })).data, payrollMapper);
export async function getAll(params = {}, accountId) {
  return mock.getAll(params, accountId);
}


// BACKEND: read one record.
// return fromApiSingle((await apiClient.get("/payroll" + "/" + encodeURIComponent(id))).data, payrollMapper);
export async function getById(id, accountId) {
  return mock.getById(id, accountId);
}


// BACKEND: create a record.
// return fromApiSingle((await apiClient.post("/payroll", payrollMapper.toApi(payload))).data, payrollMapper);
export async function create(payload, accountId) {
  return mock.create(payload, accountId);
}


// BACKEND: update a record.
// return fromApiSingle((await apiClient.patch("/payroll" + "/" + encodeURIComponent(id), payrollMapper.toApi(payload))).data, payrollMapper);
export async function update(id, payload, accountId) {
  return mock.update(id, payload, accountId);
}


// BACKEND: delete a record.
// return (await apiClient.delete("/payroll" + "/" + encodeURIComponent(id))).data;
export async function remove(id, accountId) {
  return mock.remove(id, accountId);
}

// BACKEND: read the payslip preview for an existing payroll record.
// return fromApiSingle((await apiClient.get("/payroll/" + encodeURIComponent(id) + "/payslip")).data, payrollMapper);
export async function generatePayslip(id, accountId) {
  return mock.getById(id, accountId);
}

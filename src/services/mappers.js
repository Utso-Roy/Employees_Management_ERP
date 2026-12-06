// src/services/mappers.js
import dayKey from "../Utils/calendar";

// MySQL and the API use snake_case, but the React pages keep their existing field names and display labels.
// বাংলা: database-এর snake_case field আর status এখানে React-এর format-এ বদলানো হয়।
const employeeStatus = { active: "Active", on_leave: "On Leave", inactive: "Inactive" };
const attendanceStatus = { present: "Present", late: "Late", absent: "Absent", half_day: "Half Day" };
const leaveStatus = { pending: "Pending", approved: "Approved", rejected: "Rejected" };
const payrollStatus = { paid: "Paid", pending: "Pending" };
const taskStatus = { todo: "Pending", in_progress: "In Progress", done: "Completed", blocked: "Blocked" };
const taskPriority = { low: "Low", medium: "Medium", high: "High" };

function convert(row, fields, direction) {
  return Object.fromEntries(fields.flatMap(([frontend, api, read, write]) => {
    const [from, to, transform] = direction === "read" ? [api, frontend, read] : [frontend, api, write];
    if (!Object.hasOwn(row, from) || row[from] === undefined || transform === false) return [];
    const value = row[from];
    return [[to, transform ? transform(value) : value]];
  }));
}

function mapper(fields) {
  return {
    toFrontend: (row) => convert(row, fields, "read"),
    toApi: (payload) => convert(payload, fields, "write"),
  };
}

const field = (name) => [name, name];
const readOnly = (name, api = name, read) => [name, api, read, false];
const number = (value) => value == null ? value : Number(value);
const localDate = (value) => {
  if (!value || value instanceof Date) return value;
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
};
const sqlDate = (value) => value instanceof Date ? dayKey(value) : value;
const time = (value) => value?.slice(0, 5) ?? "";
const sqlTime = (value) => value ? (value.length === 5 ? value + ":00" : value) : null;
const enumField = (name, values) => [name, name, (value) => values[value] ?? value,
  (value) => Object.keys(values).find((key) => values[key] === value) ?? value];
const employeeJoin = [readOnly("employee", "employee_name"), readOnly("department", "department_name")];
const dates = [readOnly("createdAt", "created_at"), readOnly("updatedAt", "updated_at")];

export const employeeMapper = mapper([
  readOnly("id"), ["employeeCode", "employee_code"], ...["name", "email", "phone", "address", "location"].map(field),
  ["departmentId", "department_id"], ["designationId", "designation_id"], readOnly("department", "department_name"),
  ["designation", "designation_title"], ["joinDate", "join_date", localDate, sqlDate], ["salary", "salary", number],
  enumField("status", employeeStatus), ["photoUrl", "photo_url"], ...dates,
  readOnly("attendance", "attendance", (value) => value && ({
    present: number(value.present), absent: number(value.absent),
    leaveTaken: number(value.leave_taken), leaveRemaining: number(value.leave_remaining),
  })),
]);

export const attendanceMapper = mapper([
  readOnly("id"), ["employeeId", "employee_id"], ...employeeJoin, field("date"),
  ["checkIn", "check_in", time, sqlTime], ["checkOut", "check_out", time, sqlTime],
  readOnly("hours", "work_hours", number), enumField("status", attendanceStatus),
]);

export const leaveMapper = mapper([
  readOnly("id"), ["employeeId", "employee_id"], ...employeeJoin, ["leaveTypeId", "leave_type_id"], readOnly("type", "leave_type_name"),
  ["from", "from_date"], ["to", "to_date"], readOnly("days", "days", number), field("reason"), enumField("status", leaveStatus),
  readOnly("approvedBy", "approved_by"), ...dates,
]);

const payrollFields = mapper([
  readOnly("id"), ["employeeId", "employee_id"], ...employeeJoin, ["basic", "basic_salary", number],
  ["allowances", "allowances", number], ["deductions", "deductions", number], readOnly("net", "net_salary", number),
  enumField("status", payrollStatus), ["paidAt", "paid_at"],
]);
export const payrollMapper = {
  toFrontend(row) {
    const month = row.year + "-" + String(row.month).padStart(2, "0");
    return { ...payrollFields.toFrontend(row), month, date: month + "-01" };
  },
  toApi(payload) {
    const [year, month] = payload.month?.split("-").map(Number) ?? [];
    return { ...payrollFields.toApi(payload), ...(year && month ? { year, month } : {}) };
  },
};

export const taskMapper = mapper([
  readOnly("id"), ["employeeId", "assignee_id"], readOnly("assignee", "assignee_name"), readOnly("department", "department_name"),
  field("title"), field("description"), enumField("priority", taskPriority), ["due", "due_date"], ["progress", "progress", number],
  ["rating", "rating", number], enumField("status", taskStatus),
]);

export const reportMapper = mapper([
  readOnly("id"), field("source"), field("title"), field("description"), readOnly("count", "record_count", number),
  readOnly("data", "series", (series) => series.map(({ name, value }) => ({ name, value: Number(value) }))),
]);

export const dashboardMapper = mapper([
  readOnly("id"), ["employeeId", "employee_id"], ["employee", "employee_name"], field("detail"),
  field("date"), ["timestamp", "occurred_at"], ["type", "event_type"],
]);

export const departmentMapper = mapper([readOnly("id"), field("name"), field("description")]);

export const dashboardSummaryMapper = {
  toFrontend(row) {
    return {
      totalEmployees: Number(row.total_employees), presentToday: Number(row.present_today), onLeave: Number(row.on_leave),
      openTasks: Number(row.open_tasks), trend: row.attendance_trend, distribution: row.department_distribution,
      newHires: row.new_hires.map((item) => ({ ...employeeMapper.toFrontend(item), joined: item.join_date })),
      pending: row.pending_leaves.map(leaveMapper.toFrontend), activity: row.recent_activity.map(dashboardMapper.toFrontend),
    };
  },
};

export function fromApiList(response, mapper) {
  return { data: response.data.map(mapper.toFrontend), meta: response.meta };
}

export function fromApiSingle(response, mapper) {
  return { data: mapper.toFrontend(response.data) };
}

export const leaveTypeMapper = mapper([readOnly("id"), field("name"), ["daysPerYear", "days_per_year", number]]);

export function toApiQuery(params, mapper) {
  const { employeeId, departmentId, status, priority, ...query } = params;
  return {
    ...query,
    ...(employeeId == null ? {} : { employee_id: employeeId }),
    ...(departmentId == null ? {} : { department_id: departmentId }),
    ...mapper.toApi({ status, priority }),
  };
}
export const leaveBalanceMapper = mapper([
  ["year", "year", number], ["daysPerYear", "days_per_year", number],
  ["totalDays", "total_days", number], ["usedDays", "used_days", number],
  ["availableDays", "available_days", number],
]);

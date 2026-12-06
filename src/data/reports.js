// src/data/reports.js
export default [
  { id: "attendance", title: "Attendance", description: "Daily attendance and punctuality.", dateField: "date",
    labels: ["Present", "Late", "Absent", "Half Day"] },
  { id: "payroll", title: "Payroll", description: "Net payroll by payment status.", dateField: "date",
    labels: ["Paid", "Pending"] },
  { id: "leaves", title: "Leave", description: "Requested days by approval status.", dateField: "from",
    labels: ["Approved", "Pending", "Rejected"] },
  { id: "tasks", title: "Performance", description: "Task volume by completion status.", dateField: "due",
    labels: ["Completed", "In Progress", "Pending", "Blocked"] },
];

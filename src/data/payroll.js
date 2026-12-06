// src/data/payroll.js
import employees from "./employees";
import dayKey from "../Utils/calendar";



export default Array.from({ length: 3 }, (_, offset) => {
  const now = new Date();
  const date = dayKey(new Date(now.getFullYear(), now.getMonth() - offset, 1));
  const month = date.slice(0, 7);
  return employees.map(({ id: employeeId, name: employee, department, salary }, index) => {
    const basic = Math.round(salary / 12);
    const allowances = 180 + index % 5 * 40;
    const deductions = Math.round(basic * 0.16);
    return { id: month + employeeId, employeeId, employee, department, date, month, basic, allowances, deductions,
      net: basic + allowances - deductions, status: offset || index % 4 === 0 ? "Paid" : "Pending" };
  });
}).flat();

// src/data/leaves.js
import employees from "./employees";
import { offsetDay } from "../Utils/calendar";

import { leaveTypes } from "../config/hrOptions";
const reasons = ["Family trip", "Medical appointment", "Family commitment", "Childcare", "Travel plans", "Recovery", "Personal appointment"];

export default employees.map(({ id: employeeId, name: employee, department }, index) => {
  const days = index % 4 + 1;
  const offset = index - 8;
  const status = ["Pending", "Approved", "Rejected", "Approved"][index % 4];
  return { id: "LV-" + (index + 1), employeeId, employee, department, type: leaveTypes[index % 4],
    from: offsetDay(offset), to: offsetDay(offset + days - 1), days, reason: reasons[index % reasons.length], status };
});

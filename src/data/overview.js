// src/data/overview.js
import employees from './employees';
import { formatJoinDate } from '../Utils/hrFormat';
import dayKey, { offsetDay } from '../Utils/calendar';
import leaves from "./leaves";
import tasks from "./tasks";

export default employees.map((employee, index) => {
  const leave = leaves[index];
  const task = tasks[index];
  return [
    { id: employee.id, employee: employee.name, detail: "Joined " + employee.department, date: formatJoinDate(employee.joinDate), timestamp: dayKey(employee.joinDate), type: "hire" },
    { id: leave.id, employee: leave.employee, detail: leave.type + " leave · " + leave.status.toLowerCase(), date: offsetDay(-index - 1), timestamp: offsetDay(-index - 1), type: "leave" },
    { id: task.id, employee: task.assignee, detail: task.title, date: offsetDay(-index - 2), timestamp: offsetDay(-index - 2), type: "task" },
  ];
}).flat();

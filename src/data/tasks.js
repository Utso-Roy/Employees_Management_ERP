// src/data/tasks.js
import employees from "./employees";
import { offsetDay } from "../Utils/calendar";

import { priorities, taskStatuses } from "../config/hrOptions";

const titles = [
  "Review onboarding checklist", "Update account handover", "Audit employee records", "Reconcile supply invoices",
  "Prepare campaign brief", "Review expense exceptions", "Document release process", "Clean up lead assignments",
  "Refresh brand templates", "Review engineering goals", "Reconcile payroll deductions", "Update vendor contacts",
  "Schedule candidate interviews", "Verify inventory counts", "Follow up on customer renewals", "Expand regression coverage",
  "Prepare engagement survey", "Close month-end ledger",
];

export default employees.map(({ id: employeeId, name: assignee, department }, index) => {
  const status = taskStatuses[index % 4];
  return { id: "TS-" + (index + 1), employeeId, assignee, department, title: titles[index], priority: priorities[index % 3],
    due: offsetDay(index - 4), progress: [0, 45 + index % 3 * 10, 100, 25][index % 4],
    rating: status === "Completed" ? 3.5 + index % 3 * 0.5 : null, status };
});

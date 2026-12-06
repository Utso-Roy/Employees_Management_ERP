// src/data/attendance.js
import employees from "./employees";
import { offsetDay } from "../Utils/calendar";

import { attendanceStatuses } from "../config/hrOptions";

export default Array.from({ length: 21 }, (_, offset) =>
  employees.map(({ id: employeeId, name: employee, department }, index) => {
    const date = offsetDay(-offset);
    const status = attendanceStatuses[(index + offset * 3) % 17 === 0 ? 2 : (index + offset) % 9 === 0 ? 1 : (index + offset) % 13 === 0 ? 3 : 0];
    const checkIn = status === "Absent" ? "" : status === "Late" ? "09:24" : "09:00";
    const checkOut = status === "Absent" ? "" : status === "Half Day" ? "13:00" : "17:00";
    return { id: date + employeeId, employeeId, employee, department, date, status, checkIn, checkOut,
      hours: status === "Absent" ? 0 : status === "Half Day" ? 4 : status === "Late" ? 7.6 : 8 };
  })
).flat();

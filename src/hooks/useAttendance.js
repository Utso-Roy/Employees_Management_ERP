// src/hooks/useAttendance.js
import useWorkspace from "../layouts/useWorkspace";
import * as attendanceService from "../services/attendanceService";

export default function useAttendance() {
  const { employees, attendance, accountId, commit } = useWorkspace();
  return {
    employees,
    attendance,
    async markAttendance(values) {
      const { data } = await attendanceService.markAttendance(values, accountId);
      commit("attendance", (rows) => [data, ...rows.filter((row) => row.employeeId !== data.employeeId || row.date !== data.date)]);
      return data;
    },
  };
}

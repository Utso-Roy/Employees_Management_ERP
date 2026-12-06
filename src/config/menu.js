// src/config/menu.js
import { LayoutDashboard, Users, CalendarCheck, CalendarOff, Wallet, ClipboardCheck, ChartNoAxesCombined } from "lucide-react";

export const dashboardPath = "/dashboard";

export default [
  { icon: LayoutDashboard, label: "Overview", path: dashboardPath, load: () => import("../pages/Dashboard/overview/Overview") },
  { icon: Users, label: "Employees", resources: ["employees", "departments"], path: "/dashboard/employees", load: () => import("../pages/Dashboard/employees/Employees") },
  { icon: CalendarCheck, label: "Attendance", resources: ["employees", "attendance", "departments"], path: "/dashboard/attendance", legacy: "employeeDelivery", load: () => import("../pages/Dashboard/attendance/Attendance") },
  { icon: CalendarOff, label: "Leave Management", resources: ["employees", "leaves", "leaveTypes"], path: "/dashboard/leaves", legacy: "sales", load: () => import("../pages/Dashboard/leaves/Leaves") },
  { icon: Wallet, label: "Payroll", resources: ["payroll"], path: "/dashboard/payroll", legacy: "returns", load: () => import("../pages/Dashboard/payroll/Payroll") },
  { icon: ClipboardCheck, label: "Tasks & Performance", resources: ["employees", "tasks"], path: "/dashboard/tasks", legacy: "accounting", load: () => import("../pages/Dashboard/tasks/Tasks") },
  { icon: ChartNoAxesCombined, label: "Reports", resources: ["departments"], path: "/dashboard/reports", load: () => import("../pages/Dashboard/reports/Reports") },
];

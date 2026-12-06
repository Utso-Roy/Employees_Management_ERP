import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  CalendarOff,
  Wallet,
  ClipboardCheck,
  ChartNoAxesCombined,
  Warehouse, 
} from "lucide-react";
import { Link, NavLink } from "react-router";

const menuItems = [
 { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
  { icon: Users, label: "Employees", path: "/dashboard/Products" },
  { icon: CalendarCheck, label: "Attendance", path: "/dashboard/EmployeeDelivery" },
  { icon: CalendarOff, label: "Leave Management", path: "/dashboard/Sales" },
  { icon: Wallet, label: "Payroll", path: "/dashboard/returns" },
  { icon: ClipboardCheck, label: "Tasks & Performance", path: "/dashboard/accounting" },
  { icon: ChartNoAxesCombined, label: "Reports", path: "/dashboard/reports" },
];

export function Brand({ to = "/", onClick }) {
  return (
    <Link to={to} onClick={onClick} className="brand">
      <span className="brand-mark"><Warehouse size={20} aria-hidden="true" /></span>
      <span>Employee</span>
    </Link>
  );
}

export default function Sidebar({ onNavigate }) {
  return (
    <nav aria-label="Store navigation" className="store-nav">
      {menuItems.map(({ icon, label, path }) => {
        const Icon = icon;
        return (
          <NavLink key={path} to={path} end onClick={onNavigate} className="store-nav-link">
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

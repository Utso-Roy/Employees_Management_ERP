import { Boxes, ChartNoAxesCombined, ClipboardList, LayoutDashboard, RotateCcw, ShoppingCart, Truck, Warehouse } from "lucide-react";
import { Link, NavLink } from "react-router";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
  { icon: Boxes, label: "Products", path: "/dashboard/products" },
  { icon: Truck, label: "Employee Delivery", path: "/dashboard/employeeDelivery" },
  { icon: ShoppingCart, label: "Sales", path: "/dashboard/sales" },
  { icon: RotateCcw, label: "Returns / Stock", path: "/dashboard/returns" },
  { icon: ClipboardList, label: "Accounting", path: "/dashboard/accounting" },
  { icon: ChartNoAxesCombined, label: "Reports", path: "/dashboard/reports" },
];

export function Brand({ to = "/", onClick }) {
  return (
    <Link to={to} onClick={onClick} className="brand">
      <span className="brand-mark"><Warehouse size={20} aria-hidden="true" /></span>
      <span>Tuntun Store</span>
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

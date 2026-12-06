// src/Components/Sidebar/Sidebar.jsx
import { Building2 } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import menuItems from '../../config/menu';

export function Brand({ to = "/", onClick }) {
  return (
    <Link to={to} onClick={onClick} className="brand" aria-label="PeopleOps home">
      <span className="brand-mark"><Building2 size={20} aria-hidden="true" /></span>
      <span>PeopleOps</span>
    </Link>
  );
}

export default function Sidebar({ onNavigate }) {
  return (
    <nav aria-label="HR navigation" className="store-nav">
      {menuItems.map(({ icon, label, path }) => {
        const Icon = icon;
        return (
          <NavLink key={path} to={path} end onClick={onNavigate} className="store-nav-link" aria-label={label} title={label}>
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

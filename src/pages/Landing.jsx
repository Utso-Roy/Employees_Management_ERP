// src/pages/Landing.jsx
import { Link } from "react-router";
import { ArrowRight, CalendarCheck, Users, Wallet } from "lucide-react";
import { Brand } from "../Components/Sidebar/Sidebar";
import SEO from "../Components/common/SEO";

export default function Landing() {
  return (
    <section className="landing panel panel-padding">
      <SEO title="PeopleOps" description="Manage your people, attendance, leave, payroll, and performance in one HR workspace." privatePage={false} />
      <header className="flex flex-wrap items-center justify-between gap-3"><Brand /><Link to="/login" className="button secondary">Log in</Link></header>
      <h1>Manage your people in one place</h1>
      <p className="max-w-xl text-slate-600">PeopleOps brings employee records, attendance, leave, payroll, and performance together in one HR workspace.</p>
      <Link to="/dashboard" className="button mt-6">Open dashboard <ArrowRight size={16} /></Link>
      <div className="landing-features">
        {[[Users, "Employee directory"], [CalendarCheck, "Attendance and leave"], [Wallet, "Payroll and reports"]].map((feature) => { const [Icon, label] = feature; return (
          <div key={label}><Icon size={20} aria-hidden="true" />{label}</div>
        ); })}
      </div>
    </section>
  );
}

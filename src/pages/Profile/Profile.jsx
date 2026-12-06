// src/pages/Profile/Profile.jsx

import { useContext } from "react";
import { ArrowLeft, UserRound } from "lucide-react";
import { Link } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import PageHeader from "../../Components/common/PageHeader";

export default function Profile() {
  const { user, loading } = useContext(AuthContext);

  return (
    <div className="max-w-2xl">
      <PageHeader title="Profile" description="View your PeopleOps account details.">
        <Link className="button secondary" to="/dashboard"><ArrowLeft size={16} aria-hidden="true" /> Overview</Link>
      </PageHeader>
      <section className="panel panel-padding">
        {loading ? <p role="status">Loading profile…</p> : user ? (
          <div className="flex flex-wrap items-center gap-4">
            <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-indigo-50 text-indigo-700">
              {user.photoURL ? <img className="size-full object-cover" src={user.photoURL} alt="" /> : <UserRound size={24} aria-hidden="true" />}
            </span>
            <div className="min-w-0">
              <h2 className="section-heading break-words">{user.displayName || "HR account"}</h2>
              <dl className="mt-2 text-sm">
                <dt className="font-semibold text-slate-700">Email address</dt>
                <dd className="break-words text-slate-600">{user.email || "Unavailable"}</dd>
              </dl>
            </div>
          </div>
        ) : <p className="text-sm text-slate-600"><Link className="auth-link" to="/login">Log in</Link> to view your account details.</p>}
      </section>
    </div>
  );
}

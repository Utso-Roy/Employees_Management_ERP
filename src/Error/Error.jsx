// src/Error/Error.jsx
import SEO from '../Components/common/SEO';
import { ArrowLeft, RotateCw } from "lucide-react";
import { Link, isRouteErrorResponse, useNavigate, useRouteError } from "react-router";

export default function Error() {
  const error = useRouteError();
  const navigate = useNavigate();
  const missing = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className="auth-shell">
      <SEO title="Page unavailable" description="The requested page could not be loaded." />
      <section className="auth-card" aria-labelledby="error-title">
        <h1 id="error-title" className="!mt-0">{missing ? "Page not found" : "This page couldn’t load"}</h1>
        <p className="auth-description">
          {missing ? "The address may have changed. Return to the overview or go back." : "Try reloading the page, or return to the overview."}
        </p>
        <div className="page-actions">
          <Link className="button" to="/dashboard">Go to overview</Link>
          <button className="button secondary" type="button" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} aria-hidden="true" /> Back
          </button>
          {!missing && <button className="button secondary" type="button" onClick={() => window.location.reload()}>
            <RotateCw size={16} aria-hidden="true" /> Reload
          </button>}
        </div>
      </section>
    </main>
  );
}

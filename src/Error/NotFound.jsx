// src/Error/NotFound.jsx
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import PageHeader from "../Components/common/PageHeader";

export default function NotFound() {
  return (
    <section className="panel panel-padding">
      <PageHeader title="Page not found" description="The address may have changed or the page may have moved." />
      <Link className="button" to="/dashboard"><ArrowLeft size={16} /> Go to overview</Link>
    </section>
  );
}

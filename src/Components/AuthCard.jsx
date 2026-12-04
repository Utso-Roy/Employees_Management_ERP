import { Brand } from "./Sidebar/Sidebar";

export default function AuthCard({ title, description, error, children }) {
  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <Brand />
      <h1 id="auth-title">{title}</h1>
      <p className="auth-description">{description}</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {children}
    </section>
  );
}

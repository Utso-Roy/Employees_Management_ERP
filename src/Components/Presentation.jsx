export function PageHeader({ title, description, actions }) {
  return (
    <header className="page-heading">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  );
}

export function MetricCard({ label, value, icon, tone }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {icon && <span className="metric-icon" data-tone={tone} aria-hidden="true">{icon}</span>}
    </div>
  );
}

export function TableRegion({ label, children }) {
  return <div className="table-region" role="region" aria-label={label} tabIndex={0}>{children}</div>;
}

export function FormField({ id, label, children }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export function StatusBadge({ tone, children }) {
  return <span className="status-badge" data-tone={tone}>{children}</span>;
}

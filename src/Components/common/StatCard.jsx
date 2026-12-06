// src/Components/common/StatCard.jsx
export default function StatCard({ title, value, icon: Icon, tone, hint }) {
  return (
    <article className="metric-card">
      <span className="metric-label">{title}</span>
      <strong className="metric-value">{value}</strong>
      {Icon && <span className="metric-icon" data-tone={tone}><Icon aria-hidden="true" /></span>}
      {hint && <span className="metric-hint">{hint}</span>}
    </article>
  );
}

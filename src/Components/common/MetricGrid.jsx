// src/Components/common/MetricGrid.jsx
import StatCard from "./StatCard";

export default function MetricGrid({ items }) {
  return <div className="metrics-grid">{items.map(([title, value, icon, tone, hint]) => <StatCard key={title} {...{ title, value, icon, tone, hint }} />)}</div>;
}

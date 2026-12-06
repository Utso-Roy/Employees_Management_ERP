// src/Components/common/ReportChart.jsx
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import EmptyState from "./EmptyState";

export default function ReportChart({ title, description, data, line = false, color = "#5046df", format }) {
  const Chart = line ? LineChart : BarChart;
  return (
    <section className="panel panel-padding chart-panel" aria-label={title}>
      <h2 className="section-heading">{title}</h2>
      <p className="chart-description">{description}</p>
      {data.length ? <div className="chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <Chart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#475569" }} tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tickFormatter={format} tick={{ fontSize: 11, fill: "#475569" }} tickLine={false} axisLine={false} width={format ? 78 : 32} />
            <Tooltip formatter={(value) => [format ? format(value) : value, title]} />
            {line ? <Line dataKey="value" type="monotone" stroke={color} strokeWidth={3} dot={{ r: 3 }} /> :
              <Bar dataKey="value" fill={color} radius={[5, 5, 0, 0]} maxBarSize={42} />}
          </Chart>
        </ResponsiveContainer>
      </div> : <EmptyState title="No chart data" description="Adjust the date range or department filter." />}
    </section>
  );
}

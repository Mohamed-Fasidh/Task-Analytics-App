import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function PriorityChart({ data }) {
  // ✅ SAFETY CHECK (VERY IMPORTANT)
  if (!data) return null;

  const chartData = [
    { name: "Low", value: data.low || 0 },
    { name: "Medium", value: data.medium || 0 },
    { name: "High", value: data.high || 0 },
  ];

  const COLORS = ["#4ade80", "#facc15", "#f87171"];

  return (
    <div
      style={{
        background: "#fff",
        padding: "2rem",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        maxWidth: "420px",
      }}
    >
      <h3 style={{ marginBottom: "1rem" }}>Tasks by Priority</h3>

      <PieChart width={360} height={260}>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          outerRadius={90}
          dataKey="value"
          label
        >
          {chartData.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

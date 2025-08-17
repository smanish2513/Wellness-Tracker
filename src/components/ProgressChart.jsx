// src/components/ProgressChart.jsx
import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#3B82F6", "#1E293B"]; // blue, dark gray

export default function ProgressChart({ total, done }) {
  const data = [
    { name: "Completed", value: done },
    { name: "Remaining", value: Math.max(total - done, 0) },
  ];

  return (
    <div className="flex justify-center">
      <PieChart width={220} height={220}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={3}
          isAnimationActive
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

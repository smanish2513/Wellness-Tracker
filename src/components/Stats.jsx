// src/components/Stats.jsx
import React from "react";
import ProgressChart from "./ProgressChart";

export default function Stats({ total, done, progress }) {
  return (
    <div className="space-y-3">
      <h2 className="font-semibold text-lg">Stats</h2>
      <div className="text-sm text-gray-300">Completed {done} / {total}</div>

      <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
        <div className="h-3 bg-blue-600 rounded-full" style={{ width: `${progress}%` }} />
      </div>
      <div className="text-sm text-gray-400">{progress}% progress</div>

      {/* Pie chart */}
      <div className="pt-2">
        <ProgressChart total={total} done={done} />
      </div>
    </div>
  );
}

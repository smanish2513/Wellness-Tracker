// src/components/Filters.jsx
import React from "react";

export default function Filters({ prefs, setPrefs, categories }) {
  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-lg">Filters</h2>

      <div className="flex items-center gap-2 flex-wrap">
        {["all", "active", "completed"].map((s) => (
          <button
            key={s}
            onClick={() => setPrefs((p) => ({ ...p, status: s }))}
            className={`px-3 py-1.5 rounded-full border text-sm transition ${
              prefs.status === s ? "bg-blue-600 border-blue-600" : "border-gray-700 hover:bg-gray-800"
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <select
          value={prefs.category}
          onChange={(e) => setPrefs((p) => ({ ...p, category: e.target.value }))}
          className="p-2 rounded-lg border border-gray-700 bg-gray-800 text-white w-40"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          value={prefs.query}
          onChange={(e) => setPrefs((p) => ({ ...p, query: e.target.value }))}
          placeholder="Search…"
          className="flex-1 p-2 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-400"
        />
      </div>
    </div>
  );
}

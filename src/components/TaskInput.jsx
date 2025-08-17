// src/components/TaskInput.jsx
import React, { useState } from "react";

export default function TaskInput({ onAdd, categories }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0]);

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, category);
    setTitle("");
  };

  return (
    <form onSubmit={submit} className="flex flex-col md:flex-row gap-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new habit / task… (e.g., 20-min walk)"
        className="flex-1 p-3 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-3 rounded-lg border border-gray-700 bg-gray-800 text-white focus:outline-none"
      >
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <button
        type="submit"
        className="px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50"
        disabled={!title.trim()}
      >
        Add
      </button>
    </form>
  );
}

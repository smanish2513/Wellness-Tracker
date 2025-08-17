// src/components/TaskItem.jsx
import React, { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit, categories }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [category, setCategory] = useState(task.category);

  const save = () => {
    if (!title.trim()) return;
    onEdit(task.id, title, category);
    setEditing(false);
  };

  return (
    <li className="flex items-center gap-3 bg-gray-800 p-3 rounded-lg border border-gray-700">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="h-5 w-5 accent-blue-600 cursor-pointer"
        title="Mark complete"
      />

      {!editing ? (
        <div className="flex-1">
          <div className={`font-medium ${task.completed ? "line-through text-gray-400" : ""}`}>
            {task.title}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            <span className="px-2 py-0.5 rounded-full bg-gray-900 border border-gray-700">{task.category}</span>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-2 rounded-lg border border-gray-700 bg-gray-900"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-2 rounded-lg border border-gray-700 bg-gray-900"
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      )}

      {!editing ? (
        <>
          <button
            onClick={() => setEditing(true)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-700 hover:bg-gray-700"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-sm px-3 py-1.5 rounded-lg border border-red-800 text-red-300 hover:bg-red-900/30"
          >
            Delete
          </button>
        </>
      ) : (
        <>
          <button
            onClick={save}
            className="text-sm px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700"
          >
            Save
          </button>
          <button
            onClick={() => setEditing(false)}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-700 hover:bg-gray-700"
          >
            Cancel
          </button>
        </>
      )}
    </li>
  );
}

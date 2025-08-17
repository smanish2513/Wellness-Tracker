// src/components/TaskList.jsx
import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ items, onToggle, onDelete, onEdit, categories }) {
  if (!items.length) {
    return <p className="text-gray-400">No tasks match your filters. Add a new one above.</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          categories={categories}
        />
      ))}
    </ul>
  );
}

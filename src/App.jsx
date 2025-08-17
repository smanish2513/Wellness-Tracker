// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import Card from "./components/Card";
import TaskInput from "./components/TaskInput";
import Filters from "./components/Filters";
import Stats from "./components/Stats";
import TaskList from "./components/TaskList";

/* ---------- config ---------- */
const CATEGORIES = ["Health", "Fitness", "Work", "Study", "Personal"];
const STORAGE_KEY = "wt.tasks";
const PREF_KEY = "wt.prefs";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [prefs, setPrefs] = useState({ status: "all", category: "all", query: "" });

  // hydrate from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setTasks(Array.isArray(saved) ? saved : []);
      const p = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      setPrefs({ status: p.status || "all", category: p.category || "all", query: p.query || "" });
    } catch {}
  }, []);

  // persist to localStorage
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem(PREF_KEY, JSON.stringify(prefs)), [prefs]);

  // CRUD
  const addTask = (title, category) => {
    if (!title.trim()) return;
    setTasks((t) => [{ id: uid(), title: title.trim(), category, completed: false, createdAt: Date.now() }, ...t]);
  };
  const toggleTask = (id) => setTasks((t) => t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  const editTask   = (id, title, category) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, title: title.trim(), category } : x)));
  const deleteTask = (id) => setTasks((t) => t.filter((x) => x.id !== id));
  const clearCompleted = () => setTasks((t) => t.filter((x) => !x.completed));

  // filtering & derived stats
  const filtered = useMemo(() => {
    return tasks
      .filter((t) => (prefs.status === "completed" ? t.completed : prefs.status === "active" ? !t.completed : true))
      .filter((t) => (prefs.category === "all" ? true : t.category === prefs.category))
      .filter((t) => (prefs.query ? t.title.toLowerCase().includes(prefs.query.toLowerCase()) : true));
  }, [tasks, prefs]);

  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const progress = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-4">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <header className="py-6 flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Wellness Tracker</h1>
          <button
            onClick={clearCompleted}
            className="text-sm px-3 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 disabled:opacity-40"
            disabled={!done}
            title="Remove all completed tasks"
          >
            Clear Completed ({done})
          </button>
        </header>

        {/* New Task */}
        <Card className="mb-6">
          <TaskInput onAdd={addTask} categories={CATEGORIES} />
        </Card>

        {/* Filters + Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <Filters prefs={prefs} setPrefs={setPrefs} categories={CATEGORIES} />
          </Card>
          <Card>
            <Stats total={total} done={done} progress={progress} />
          </Card>
        </div>

        {/* Task List */}
        <Card>
          <TaskList
            items={filtered}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
            categories={CATEGORIES}
          />
        </Card>
      </div>
    </div>
  );
}

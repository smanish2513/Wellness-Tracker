// src/components/Card.jsx
import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-gray-900/80 rounded-2xl shadow-xl border border-gray-800 p-5 ${className}`}>
      {children}
    </div>
  );
}

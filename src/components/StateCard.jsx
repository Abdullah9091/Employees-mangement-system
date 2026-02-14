import React from "react"
export default function StatCard({ title, value, color }) {
  return (
    <div className={`p-4 rounded-lg text-white ${color}`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{value}</h2>
      <button className="mt-3 text-xs underline">View List</button>
    </div>
  )
}

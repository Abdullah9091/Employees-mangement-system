import React from "react"
import { UserPlus, LogOut } from "lucide-react"

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-[#ffe6cc] px-4 rounded-b-2xl sm:px-6 py-4 shadow-lg border-gray-800 outline-none">

      {/* LEFT */}
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="Admin Avatar"
          className="w-9 h-9 rounded-full border-2 border-orange-500 object-cover"
        />

        <div className="hidden sm:block text-sm text-gray-400">
          Welcome back,
          <span className="block text-black font-semibold">Admin</span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Add Employee */}
        <button
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition
          text-white px-3 sm:px-4 py-2 rounded-md text-sm font-medium shadow
          outline-none focus:outline-none focus:ring-0"
        >
          <UserPlus size={18} />
          <span className="hidden sm:inline">Add Employee</span>
        </button>

        {/* Logout */}
        <button
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 transition
          text-white px-3 sm:px-4 py-2 rounded-md text-sm font-medium shadow
          outline-none focus:outline-none focus:ring-0"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>

      </div>
    </header>
  )
}

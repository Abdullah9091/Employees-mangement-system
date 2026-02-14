import React from "react";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  CalendarCheck,
  DollarSign,
  Bell
} from "lucide-react";

export default function Sidebar({ activeComponent, setActiveComponent }) {
  const menuItems = [
    { icon: <LayoutDashboard size={18} />, text: "Dashboard" },
    { icon: <UserPlus size={18} />, text: "Add Employees" },
    { icon: <Users size={18} />, text: "View Employees" },
    { icon: <LayoutDashboard size={18} />, text: "Leave Management" },

    { icon: <Building2 size={18} />, text: "Departments" },
    { icon: <CalendarCheck size={18} />, text: "Attendance" },
    { icon: <DollarSign size={18} />, text: "Payroll" },
    { icon: <Bell size={18} />, text: "Announcements" },
  ];

  return (
    <aside className="w-64 bg-[#ffe6cc] min-h-screen p-4">
      <h1 className="text-orange-600 font-bold text-lg mb-6">
        Employee Management System
      </h1>

      <nav className="space-y-2 text-sm">
        {menuItems.map((item) => (
          <MenuItem
            key={item.text}
            icon={item.icon}
            text={item.text}
            active={activeComponent === item.text}
            onClick={() => setActiveComponent(item.text)}
          />
        ))}
      </nav>
    </aside>
  );
}

function MenuItem({ icon, text, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 p-2 rounded cursor-pointer
      ${active ? "bg-orange-100 text-orange-600" : "hover:bg-orange-50"}`}
    >
      {icon}
      <span>{text}</span>
    </div>
  );
}

import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StateCard";
import ViewEmployees from "../components/ViewEmployee";
import AddEmployee from "../components/AddEmployee";
import Departments from "../components/Departments";
import Attendance from "../components/Attendence";
import Payroll from "../components/Payroll";
import Announcements from "../components/Announcements";
import LeaveManagement from "../components/LeaveManagement";

export default function AdminDashboard() {
  const [activeComponent, setActiveComponent] = useState("Dashboard");

  const renderMainContent = () => {
    switch (activeComponent) {
      
      case "Add Employees":
        return <AddEmployee />;
        case "View Employees":
          return <ViewEmployees />;

      case "Leave Management":
        return <LeaveManagement />;

      case "Departments":
        return <Departments />;

      case "Attendance":
        return <Attendance />;

      case "Payroll":
        return <Payroll />;

      case "Announcements":
        return <Announcements />;

      default:
        return (
          <div className="p-6">
             <h2 className="text-xl font-semibold mb-6">
              Well Come Admin
            </h2>
            <h2 className="text-xl font-semibold mb-6">
              Here’s what’s happening with your team today.
            </h2>

            {/* TOP STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <StatCard
                title="Total Employees"
                value="2"
                color="bg-orange-400"
              />
              <StatCard
                title="On Leave Today"
                value="0"
                color="bg-indigo-500"
              />
              <StatCard
                title="Total Departments"
                value="6"
                color="bg-teal-500"
              />
              <StatCard
                title="Pending Approvals"
                value="0"
                color="bg-blue-500"
              />
            </div>

            {/* BOTTOM STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                title="Present Today"
                value="2"
                color="bg-green-500"
              />
              <StatCard
                title="Total Announcements"
                value="3"
                color="bg-purple-500"
              />
              <StatCard
                title="Approved Leave"
                value="1"
                color="bg-emerald-500"
              />
              <StatCard
                title="Pending Payroll"
                value="2"
                color="bg-red-500"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar
        activeComponent={activeComponent}
        setActiveComponent={setActiveComponent}
      />

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />
        {renderMainContent()}
      </div>
    </div>
  );
}

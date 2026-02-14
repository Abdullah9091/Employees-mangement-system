import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteEmployee,
  updateEmployee,
} from "../Features/addemployeeSlice";

export default function ViewEmployees() {
  const employees = useSelector((state) => state.employees.employees);
  const dispatch = useDispatch();

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editEmployee, setEditEmployee] = useState(null);

  if (employees.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-center text-gray-500">No employees added yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow px-4 pt-5">
      <h3 className="text-2xl font-bold mb-6">Employees List</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Profile</th>
              <th className="p-3">Name</th>
              <th className="p-3">Department</th>
              <th className="p-3">Salary</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  {emp.imagePreview ? (
                    <img
                      src={emp.imagePreview}
                      className="w-10 h-10 rounded-full"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      {emp.name[0]}
                    </div>
                  )}
                </td>
                <td className="p-3 font-medium">{emp.name}</td>
                <td className="p-3">{emp.department}</td>
                <td className="p-3">${emp.salary}</td>

                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => setSelectedEmployee(emp)}
                    className="text-xs px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    View
                  </button>
                  <button
                    onClick={() => setEditEmployee(emp)}
                    className="text-xs px-3 py-1 bg-indigo-500 text-white rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(deleteEmployee(emp.id))}
                    className="text-xs px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VIEW MODAL */}
      {selectedEmployee && (
        <Modal onClose={() => setSelectedEmployee(null)}>
          <h3 className="text-xl font-bold mb-4">Employee Details</h3>
          <Detail label="Name" value={selectedEmployee.name} />
          <Detail label="Email" value={selectedEmployee.email} />
          <Detail label="Department" value={selectedEmployee.department} />
          <Detail label="Salary" value={`$${selectedEmployee.salary}`} />
          <Detail label="Experience" value={`${selectedEmployee.experience} yrs`} />
        </Modal>
      )}

      {/* EDIT MODAL */}
      {editEmployee && (
        <EditModal
          employee={editEmployee}
          onClose={() => setEditEmployee(null)}
          onSave={(data) => {
            dispatch(updateEmployee(data));
            setEditEmployee(null);
          }}
        />
      )}
    </div>
  );
}

/* ---------- Reusable Components ---------- */

const Modal = ({ children, onClose }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-500"
      >
        ✕
      </button>
      {children}
    </div>
  </div>
);

const Detail = ({ label, value }) => (
  <p className="text-sm mb-2">
    <span className="font-medium">{label}:</span> {value}
  </p>
);

const EditModal = ({ employee, onClose, onSave }) => {
  const [data, setData] = useState(employee);

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  return (
    <Modal onClose={onClose}>
      <h3 className="text-xl font-bold mb-4">Edit Employee</h3>

      {["name", "department", "salary", "experience", "email"].map((field) => (
        <input
          key={field}
          name={field}
          value={data[field]}
          onChange={handleChange}
          placeholder={field}
          className="w-full border rounded px-3 py-2 mb-3 text-sm"
        />
      ))}

      <div className="flex justify-end gap-2">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm border rounded"
        >
          Cancel
        </button>
        <button
          onClick={() => onSave(data)}
          className="px-4 py-2 text-sm bg-indigo-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </Modal>
  );
};

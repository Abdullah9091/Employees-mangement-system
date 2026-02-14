import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../Features/addemployeeSlice";
import { motion } from "framer-motion";

export default function AddEmployee() {
  const dispatch = useDispatch();

  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    salary: "",
    experience: "",
    department: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files && files[0]) {
      setPreview(URL.createObjectURL(files[0]));
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addEmployee({
        id: Date.now(),
        ...formData,
        imagePreview: preview,
      })
    );

    setFormData({
      name: "",
      username: "",
      email: "",
      password: "",
      salary: "",
      experience: "",
      department: "",
      image: null,
    });
    setPreview(null);
  };

  return (
    <div className="w-full flex justify-center px-1 pt-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl bg-white rounded-xl shadow-md p-5 sm:p-6"
      >
        <h2 className="text-xl sm:text-2xl font-semibold mb-1">
          Add Employee
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Enter employee details
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {/* Avatar Upload */}
          <div className="sm:col-span-2 flex items-center gap-4">
            <div className="relative group">
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-indigo-400 overflow-hidden flex items-center justify-center bg-indigo-50">
                {preview ? (
                  <img
                    src={preview}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-bold text-indigo-600">
                    {formData.name
                      ? formData.name.charAt(0).toUpperCase()
                      : "?"}
                  </span>
                )}
              </div>

              {/* Hover Overlay */}
              <label className="absolute inset-0 bg-black/40 text-white text-xs rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition">
                Upload
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-600">
                Profile Picture
              </p>
              <p className="text-[11px] text-gray-400">
                JPG or PNG • Max 2MB
              </p>
            </div>
          </div>

          <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} />
          <Input label="Username" name="username" value={formData.username} onChange={handleChange} />
          <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} />
          <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} />
          <Input label="Salary" name="salary" value={formData.salary} onChange={handleChange} />
          <Input label="Experience (Years)" name="experience" value={formData.experience} onChange={handleChange} />

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Department
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full text-sm border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select Department</option>
              <option>HR</option>
              <option>IT</option>
              <option>Finance</option>
              <option>Marketing</option>
            </select>
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 active:scale-95 transition"
            >
              Add Employee
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

const Input = ({ label, name, type = "text", value, onChange }) => (
  <div>
    <label className="block text-xs font-medium text-gray-600 mb-1">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required
      className="w-full text-sm border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
  </div>
);

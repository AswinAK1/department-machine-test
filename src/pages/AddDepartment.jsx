// src/pages/AddDepartment.jsx
import { useState } from "react";
import { addDepartment } from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddDepartment() {
  const [dept_name, setDeptName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await addDepartment({ dept_name, description });
    navigate("/departments");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200 px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transition-all"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add Department
        </h3>

        {/* Department Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Department Name
          </label>
          <input
            type="text"
            placeholder="Enter department name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setDeptName(e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Description
          </label>
          <textarea
            rows="4"
            placeholder="Enter department description"
            className="w-full px-4 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate("/departments")}
            className="w-1/2 border border-gray-300 text-gray-700 py-2.5 rounded-lg hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="w-1/2 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

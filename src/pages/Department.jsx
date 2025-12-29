import { useEffect, useState } from "react";
import { getDepartments, deleteDepartment } from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getDepartments();
    setDepartments(res.data);
  };

  const handleDelete = async (id) => {
    await deleteDepartment(id);
    loadData();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Departments
        </h2>

        <button
          onClick={() => navigate("/add-department")}
          className="mt-4 sm:mt-0 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-md transition"
        >
          + Add Department
        </button>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {departments.map((dept) => (
          <div
            key={dept._id}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition duration-300"
          >
            <h4 className="text-lg font-semibold text-gray-800">
              {dept.dept_name}
            </h4>

            <p className="text-sm text-gray-600 mt-2 line-clamp-3">
              {dept.description}
            </p>

            <div className="mt-4 flex justify-between items-center">
              <button
                onClick={() => navigate(`/department/${dept._id}`)}
                className="text-sm font-medium text-blue-600 hover:text-blue-800 transition"
              >
                View Details
              </button>

              <button
                onClick={() => handleDelete(dept._id)}
                className="text-sm font-medium text-red-600 hover:text-red-800 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {departments.length === 0 && (
        <div className="text-center text-gray-500 mt-16">
          No departments found.
        </div>
      )}
    </div>
  );
}

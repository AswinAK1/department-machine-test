import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOneDepartment } from "../api/axios";

export default function DepartmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dept, setDept] = useState(null);

  useEffect(() => {
    loadDepartment();
  }, []);

  const loadDepartment = async () => {
    const res = await getOneDepartment(id);
    setDept(res.data);
  };

  if (!dept) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-gray-500 animate-pulse">
          Loading department details...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transition-all">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          {dept.dept_name}
        </h2>

        <p className="text-gray-600 leading-relaxed mb-6">
          {dept.description}
        </p>

        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition"
        >
          ← Back to Departments
        </button>
      </div>
    </div>
  );
}

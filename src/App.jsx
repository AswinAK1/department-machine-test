import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Departments from "./pages/Department";
import AddDepartment from "./pages/AddDepartment";
import DepartmentDetails from "./pages/DepartmentDetails";

const PrivateRoute = ({ children }) => {
  return localStorage.getItem("token")
    ? children
    : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            localStorage.getItem("token")
              ? <Navigate to="/login" />
              : <Navigate to="/departments" />
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/departments"
          element={
            <PrivateRoute>
              <Departments />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-department"
          element={
            <PrivateRoute>
              <AddDepartment />
            </PrivateRoute>
          }
        />

        <Route
          path="/department/:id"
          element={
            <PrivateRoute>
              <DepartmentDetails />
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

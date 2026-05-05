import "./App.css";
import Login from "./Components/Pages/Login";
import Register from "./Components/Pages/Register";
import AddStudent from "./Components/Pages/AddStudent";
import Dashboard from "./Components/Pages/Dashboard";
import AllStudents from "./Components/Pages/AllStudents";
import StudentDetails from "./Components/Pages/StudentDetails";
import fetchDatabase from "./Components/apiFetch/StudentApi";
import ProtectedLayout from "./Components/layouts/ProtectedLayout";
import { Toaster } from "react-hot-toast";
import { useState, useEffect } from "react";
import PublicLayout from "./Components/layouts/PublicLayout";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetchDatabase();
      } catch (error) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/addStudent" element={<AddStudent />} />
          <Route path="/allStudents" element={<AllStudents />} />
          <Route path="/studentDetails/:id" element={<StudentDetails />} />
          <Route path="/studentDetails" element={<StudentDetails />} />
        </Route>
      </Route>,
    ),
  );

  return (
    <>
      <Toaster position="top-center" />
      <RouterProvider router={router} />
    </>
  );
}

export default App;

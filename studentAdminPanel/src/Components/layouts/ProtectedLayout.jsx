import { Navigate, Outlet, useNavigate } from "react-router";
import Layout from "./Layout";
import PublicLayout from "./PublicLayout";
const ProtectedLayout = () => {

  return localStorage.getItem("session") ? <Layout /> : <Navigate to="/login" /> ;
};

export default ProtectedLayout;

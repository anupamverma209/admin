import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { admin, admintoken, isLoading } = useContext(AuthContext); // ✅ fixed: admintoken

  console.log("admintoken:", admintoken);
  console.log("admin:", admin);

  if (isLoading) {
    return <div className="text-center mt-10">Checking authentication...</div>;
  }

  if (!admintoken || !admin) {
    return <Navigate to="/login" replace />;
  }

  if (admin.accountType !== "Admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../auth";

const ProtectedRoute = () => getToken() ? <Outlet /> : <Navigate to="/" replace />;

export default ProtectedRoute;

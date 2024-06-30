import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
    if(!token) return <Navigate to="/login" />

    return <Outlet />
}
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface ProtectedRouteProps {
    allowed: Priviledge
    redirect?: string
    children?: React.ReactElement
}

export default function ProtectedRoute({ allowed, redirect, children }: ProtectedRouteProps) {
    const { getPriviledge } = useAuth();

    if(getPriviledge() < allowed) {
        return redirect ? <Navigate to={redirect} /> : null;
    }

    return children ? children : <Outlet />;
}
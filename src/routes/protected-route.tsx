import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface ProtectedRouteProps {
    allowed: Priviledge
    redirect?: string
    children?: React.ReactElement | React.ReactElement[]
}

export default function ProtectedRoute({ allowed, redirect, children }: ProtectedRouteProps) {
    const { getPriviledge } = useAuth();

    if(getPriviledge() < allowed) {
        return <Navigate to={redirect ? redirect : "/"} />
    }

    return children ? children : <Outlet />;
}
import React from "react";
import { Outlet } from "react-router-dom";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface ProtectedRouteProps {
    priviledge: Priviledge
    fallback?: React.ReactElement
    children?: React.ReactElement | React.ReactElement[]
}

export default function ProtectedRoute({ priviledge, fallback, children }: ProtectedRouteProps) {
    const { getPriviledge } = useAuth();

    if(getPriviledge() < priviledge) {
        return fallback ? fallback : null;
    }

    return children ? children : <Outlet />;
}
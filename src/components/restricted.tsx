import React from "react";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface Restricted {
    priviledge: Priviledge
    fallback?: React.ReactElement
    children: React.ReactElement | React.ReactElement[]
}

export default function Restricted({ priviledge, fallback, children }: Restricted) {
    const { getPriviledge } = useAuth();

    if(getPriviledge() < priviledge) {
        return fallback ? fallback : null;
    }

    return children;
}
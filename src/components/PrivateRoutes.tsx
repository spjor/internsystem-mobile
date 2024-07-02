import { Navigate, Outlet } from "react-router-dom";

interface PrivateRoutesProps {
    isAllowed: boolean,
    redirectPath: string
}

export default function PrivateRoutes({ isAllowed, redirectPath }: PrivateRoutesProps) {
    if(!isAllowed) {
        return <Navigate to={redirectPath} replace />
    }

    return <Outlet />
}
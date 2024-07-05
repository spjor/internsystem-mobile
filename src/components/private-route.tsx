import { Navigate, Outlet } from "react-router-dom";

interface PrivateRouteProps {
    isAllowed: boolean,
    redirectPath: string
    children?: React.ReactElement
}

export default function PrivateRoute({ isAllowed, redirectPath, children }: PrivateRouteProps) {
    if(!isAllowed) {
        return <Navigate to={redirectPath} />
    }

    return children ? children : <Outlet />;
}
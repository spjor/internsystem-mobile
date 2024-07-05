
import PrivateRoute from "src/components/private-route";
import Navbar from "src/components/navbar/navbar";
import useAuth from "src/hooks/use-auth";

export default function InsiderLayout() {
    const { isAuthenticated } = useAuth();
    
    return (
        <>
            <Navbar />
            <PrivateRoute isAllowed={isAuthenticated()} redirectPath="/login" />
        </>
    );
}

import Navbar from "src/components/navbar";
import useAuth from "src/hooks/use-auth";
import PrivateRoute from "../private-route";

export default function InsiderLayout() {
    const { isAuthenticated } = useAuth();
    
    return (
        <>
            <Navbar />
            <PrivateRoute isAllowed={isAuthenticated()} redirectPath="/login" />
        </>
    );
}
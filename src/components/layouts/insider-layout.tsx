
import PrivateRoute from "../private-route";
import Navbar from "../navbar/navbar";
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
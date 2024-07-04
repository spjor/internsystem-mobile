
import { useContext } from "react";
import { Auth, AuthContext } from "src/lib/auth-provider";


export default function useAuth(): Auth {
    return useContext(AuthContext);
}


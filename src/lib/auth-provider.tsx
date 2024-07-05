import { useNavigate } from "react-router-dom";
import { clearAccessToken, getAccessToken, storeAccessToken } from "src/lib/token-storage";
import { createContext } from "react";
import api from "src/lib/api-client";

export type Auth = {
    login: (username: string, password: string) => Promise<void>,
    logout: () => void,
    isAuthenticated: () => boolean,
}

export const AuthContext = createContext({} as Auth);

/* Props/params for the AuthProvider element */
interface AuthProviderProps {
    children: React.ReactElement
}

/* Element to provide the context to all child components */
export default function AuthProvider({ children }: AuthProviderProps) {
    const navigate = useNavigate();

    const login = async (username: string, password: string ) => {
        const payload = { Username: username, Password: password };
        const response = await api.post('/login', payload);

        storeAccessToken(response.data.token);
    }

    const logout = () => {
        clearAccessToken();
        navigate('/login');
    }

    const isAuthenticated = () => {
        return getAccessToken() != null;
    }
    
    return (
        <AuthContext.Provider value={{ login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
}
import { clearAccessToken, getAccessToken, storeAccessToken } from 'src/lib/token-storage';
import { createContext } from 'react';
import api from 'src/lib/api-client';

export type Auth = {
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    isAuthenticated: () => boolean;
};

export const AuthContext = createContext({} as Auth);
interface AuthProviderProps {
    children: React.ReactElement;
}

/* Wraps application to store auth-state and provide auth functions */
export default function AuthProvider({ children }: AuthProviderProps) {
    /* Sends login request to backend and stores token locally */
    const login = async (username: string, password: string) => {
        const payload = { Username: username, Password: password };
        const response = await api.post('/login', payload);

        storeAccessToken(response.data.token);
    };

    /* Only clears access token from local storage (for now) */
    const logout = async () => {
        clearAccessToken();
    };

    /* Checks if a token is stored localy */
    const isAuthenticated = () => {
        return getAccessToken() != null;
    };

    return <AuthContext.Provider value={{ login, logout, isAuthenticated }}>{children}</AuthContext.Provider>;
}

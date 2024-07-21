import { clearAccessToken, getAccessToken, storeAccessToken } from 'src/lib/token-storage';
import { createContext } from 'react';
import api from 'src/lib/api-client';

export const AuthContext = createContext({});

interface AuthProviderProps {
    children: React.ReactElement;
}

export default function AuthProvider({ children }: AuthProviderProps) {

    const login = async (username: string, password: string) => {
        const payload = { username: username, password: password };
        const response = await api.post('/login', payload);

        storeAccessToken(response.data.token);
    };

    const logout = async () => {
        clearAccessToken();
    };

    const isAuthenticated = () => {
        return getAccessToken() != null;
    };

    return (
        <AuthContext.Provider value={{ login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>);
}

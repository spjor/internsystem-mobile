import { clearAccessToken, getAccessToken, storeAccessToken } from 'src/lib/token-storage';
import { createContext, useState } from 'react';
import api from 'src/lib/api-client';
import router from 'src/router';

export type Auth = {
    login: (username: string, password: string) => Promise<void>
    logout: () => Promise<void>
    isAuthenticated: () => boolean
    getUserId: () => string
}

export const AuthContext = createContext({} as Auth);

interface AuthProviderProps {
    children: React.ReactElement;
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const [userId, setUserId] = useState("");

    const login = async (username: string, password: string) => {
        const payload = { username: username, password: password };
        const response = await api.post('/login', payload);

        storeAccessToken(response.data.token);
        setUserId(response.data.phoneNumber);

    };

    const logout = async () => {
        clearAccessToken();
        setUserId("");
        router.navigate('/login');
    };

    const isAuthenticated = () => {
        return getAccessToken() != null;
    };

    const getUserId = () => {
        if(!isAuthenticated()) {
            router.navigate('/login')
        }
        return userId;
    }

    return (
        <AuthContext.Provider value={{ login, logout, isAuthenticated, getUserId }}>
            {children}
        </AuthContext.Provider>);
}

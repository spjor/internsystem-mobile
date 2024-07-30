import { clearAccessToken, getAccessToken, storeAccessToken } from 'src/util/token-storage';
import { createContext, useState } from 'react';
import api from 'src/lib/api-client';
import router from 'src/router';
import Priviledge from 'src/types/priviledge';

export type Auth = {
    login: (username: string, password: string) => Promise<void>
    logout: () => Promise<void>
    isAuthenticated: () => boolean
    getUserId: () => string
    getPriviledge: () => Priviledge
}

export const AuthContext = createContext({} as Auth);

interface AuthProviderProps {
    children: React.ReactElement;
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const [userId, setUserId] = useState("");
    const [priviledge, setPriviledge] = useState(Priviledge.Unauthenticated);

    if(userId == '') {
        clearAccessToken();
    }

    const login = async (username: string, password: string) => {
        const payload = { username: username, password: password };
        const response = await api.post('/login', payload);

        console.log(response);

        storeAccessToken(response.data.token);
        setUserId(response.data.phone);
        setPriviledge(response.data.priviledge);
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
        return userId;
    }

    const getPriviledge = () => {
        return priviledge;
    }

    return (
        <AuthContext.Provider value={{ login, logout, isAuthenticated, getUserId, getPriviledge }}>
            {children}
        </AuthContext.Provider>
    );
}


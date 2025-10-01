import { clearAccessToken, getAccessToken, storeAccessToken } from 'src/util/token-storage';
import { useState } from 'react';
import api from 'src/lib/api-client';
import router from 'src/router';
import Priviledge from 'src/types/priviledge';
import { AuthContext } from 'src/hooks/use-auth';

interface AuthProviderProps {
    children: React.ReactElement;
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const [userId, setUserId] = useState("");
    const [priviledge, setPriviledge] = useState(Priviledge.Unauthenticated);
    const [userRoles, setUserRoles] = useState<string[]>([]); 

    if(userId == '') {
        clearAccessToken();
    }

    const login = async (username: string, password: string) => {
        const payload = { username: username, password: password };
        const response = await api.post('/login', payload);


        storeAccessToken(response.data.token);
        setUserId(response.data.phone);
        setPriviledge(response.data.priviledge);
        const userRoles = response.data.roles.map((role: any) => role.description);
        setUserRoles(userRoles);
    };

    const logout = async () => {
        clearAccessToken();
        setUserId("");
        setPriviledge(Priviledge.Unauthenticated);
        setUserRoles([]);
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

    const getUserRolles = () => {
        return userRoles;
    }

    return (
        <AuthContext.Provider value={{ login, logout, isAuthenticated, getUserId, getPriviledge, getUserRolles }}>
            {children}
        </AuthContext.Provider>
    );
}


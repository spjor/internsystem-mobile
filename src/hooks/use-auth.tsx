import { createContext, useContext } from 'react';
import Priviledge from 'src/types/priviledge';

export type Auth = {
    login: (username: string, password: string) => Promise<void>
    logout: () => Promise<void>
    isAuthenticated: () => boolean
    getUserId: () => string
    getUserRolles: () => string[]
    getPriviledge: () => Priviledge
}

export const AuthContext = createContext({} as Auth);

export default function useAuth(): Auth {
    return useContext(AuthContext);
}

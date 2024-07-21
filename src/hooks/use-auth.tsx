import { useContext } from 'react';
import { AuthContext } from 'src/lib/auth-provider';

interface Auth {
    login: (username: string, password: string) => Promise<void>,
    logout: () => Promise<void>,
    isAuthenticated: () => boolean
}

export default function useAuth(): Auth {
    return useContext(AuthContext);
}

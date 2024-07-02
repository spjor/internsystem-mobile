import { createContext, useContext } from "react";
import * as authService from "src/services/auth-service";
import { LoginInput } from "src/types/auth-types";
import { clearAccessToken, storeAccessToken } from "src/utils/tokens";

interface AuthContext {
    login: (credentials: LoginInput) => Promise<void>,
    logout: () => void
}

interface AuthProviderProps {
    children: React.ReactElement
}

const AuthContext = createContext<AuthContext>({} as AuthContext);

export function AuthProvider({ children }: AuthProviderProps) {
    const login = async (credentials: LoginInput) => {
        await authService.login(credentials).then((response) =>  storeAccessToken(response.data.token))
    }

    const logout = () => {
        clearAccessToken();
    }
    
    return (
        <AuthContext.Provider value={{ login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default function useAuth() {
    return useContext(AuthContext);
}


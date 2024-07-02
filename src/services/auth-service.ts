import api from "src/config/axios";
import { LoginInput } from "src/types/auth-types";

export function login(data: LoginInput) {
    return api.post('/login', data);
}
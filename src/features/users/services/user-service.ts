import api from "src/lib/api-client";
import User from "src/types/user";

const ENDPOINT = '/user';

type CreateUserInput = {
    phone: string,
    name: string,
    password: string
    email: string,
    ssn: string,
    roles: number[]
    priviledge: number
}

type UserCreated = {
    phone: string
}

export async function createUser(payload: CreateUserInput): Promise<UserCreated>  {
    const { data } = await api.post(ENDPOINT, payload);
 
    return data;
}

export async function getAllUsers(): Promise<User[]> {
    const { data } = await api.get(ENDPOINT);

    return data; 
}



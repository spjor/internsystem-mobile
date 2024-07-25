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

type UserResponse = {
    phone: string,
    name: string,
    password: string
    email: string,
    ssn: string,
    roles?: { 
        roleId: number, 
        description: string
    }[],
    priviledge: number,
    lastLogin: string
}

function transformUser(data: UserResponse): User {
    
    return {
        phone: data.phone,
        name: data.name,
        email: data.email,
        ssn: data.ssn,
        roles: data.roles ? data.roles.map((role) => {
           
            return {
            id: role.roleId, 
            description: role.description
            }; 
        }) : [], 
        priviledge: data.priviledge,
        lastLogin: new Date(data.lastLogin)
    }
}

export async function getAllUsers(): Promise<User[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((user: UserResponse) => transformUser(user));
}

// Vlad
export async function getCurrentUser(phone: string): Promise<User> {
    const { data } = await api.get(`${ENDPOINT}/${phone}`);
    return transformUser(data);
}


export async function updateUserPassword(phone: string, newPassword: string): Promise<void> {
    try {
        await api.put(`${ENDPOINT}/${phone}`, { newPassword }); // To be continued
    } catch (error) {
        console.error('Error updating password:', error);
        throw error;
    }
}

// To be continued
/*export async function verifyPassword(storedHash: string, providedPassword: string): Promise<boolean> {
    
    return bcrypt.compareSync(providedPassword, storedHash);
}
*/


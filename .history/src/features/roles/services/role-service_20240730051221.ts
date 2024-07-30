import api from 'src/lib/api-client';
import {Role} from 'src/types/role';

const ENDPOINT = '/role';

type NewRole = {
    roleId: number,
    navn: string,
    arbeidskrav: number,
    vekting: number
}

type RoleCreated = {
    RoleId: number
}

export async function createRole(payload: NewRole): Promise<RoleCreated> {
    const { data } = await api.post(ENDPOINT, payload);

    return data;
}

type RoleResponse = {
    roleId: number;
    description: string;
    shiftRequirement: number;
    extraPoints?: number;
    shiftWeight: number;
};

function transformRole(data: RoleResponse) {
    return {
        RoleId: data.roleId,
        Description: data.description,
        ShiftRequirement: data.shiftRequirement,
        ExtraPoints: data.extraPoints,
        ShiftWeight: data.shiftWeight,
    }
}

export async function getRole(id: number): Promise<Role> {
    const { data } = await api.get(ENDPOINT + "/" + id);

    return transformRole(data);
}

export async function getAllRole(): Promise<Role[]> {
    const { data } = await api.get(ENDPOINT);
    console.log("API Response:", data);
    return data.map((role: RoleResponse) => transformRole(role));
}


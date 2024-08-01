import api from 'src/lib/api-client';
import{Role}from 'src/types/role';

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
        roleId: data.roleId,
        description: data.description,
        shiftRequirement: data.shiftRequirement,
        extraPoints: data.extraPoints,
        shiftWeight: data.shiftWeight,
    }
}

export async function getRole(id: number): Promise<Role> {
    const { data } = await api.get(ENDPOINT + "/" + id);

    return transformRole(data);
}

export async function getAllRole(): Promise<Role[]> {
    const { data } = await api.get('/api/role');
    console.log("Data:" + data);
    return data.map(transformRole);
}

export async function updateRole(id: number, payload: Partial<Role>): Promise<Role> {
    const { data } = await api.put(`${ENDPOINT}/${id}`, payload);
    return transformRole(data);
}

export async function deleteRole(id: number): Promise<void> {
    const deleteUrl = `${ENDPOINT}/${id}`;
    console.log(`DELETE request URL: ${deleteUrl}`);
    await api.delete(deleteUrl);
}



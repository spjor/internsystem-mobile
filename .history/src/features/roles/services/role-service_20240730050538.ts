import api from 'src/lib/api-client';
import Role from 'src/types/role';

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
    roleId: number,
    navn: string,
    arbeidskrav: number,
    vekting: number
}

function transformRole(data: RoleResponse) {
    return {
        roleId: data.roleId,
        navn: data.navn,
        arbeidskrav: data.arbeidskrav,
        vekting: data.vekting
    }
}

export async function getRole(id: number): Promise<Role> {
    const { data } = await api.get(ENDPOINT + "/" + id);

    return transformRole(data);
}

export async function getAllRole(): Promise<Role[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((role: RoleResponse) => transformRole(role));
}


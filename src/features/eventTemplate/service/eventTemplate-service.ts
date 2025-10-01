import api from 'src/lib/api-client';
import EventTemplate from 'src/types/eventTemplate';
import EventTemplateRole from 'src/types/eventTemplateRole';
import { Role } from 'src/types/role';

const ENDPOINT = '/eventtemplate';

type EventTemplateResponse = {
    id: number;
    name: string;
    description: string;
    createdDate: string;
    defaultDurationHours: number;
    requiredRoles: EventTemplateRole[];
};

type CreateEventTemplateDTO = {
    name: string;
    description?: string;
    defaultDurationHours?: number;
    requiredRoles: EventTemplateRole[];
}


type UpdateEventTemplateDTO = {
    name: string;
    description?: string;
    defaultDurationHours?: number;
    requiredRoles: EventTemplateRole[];
}

function transformEventTemplate(data: EventTemplateResponse): EventTemplate {
    return {
        ...data,
        createdDate: new Date(data.createdDate)
    };
}

export async function getEventTemplates(): Promise<EventTemplate[]> {
    const { data } = await api.get(ENDPOINT);
    return data.map((template: EventTemplateResponse) => transformEventTemplate(template));
}

export async function getEventTemplate(id: number): Promise<EventTemplate> {
    const { data } = await api.get(`${ENDPOINT}/${id}`);
    return transformEventTemplate(data);
}

export async function createEventTemplate(payload: CreateEventTemplateDTO): Promise<EventTemplate> {
    const { data } = await api.post(ENDPOINT, payload);
    return transformEventTemplate(data);
}

export async function updateEventTemplate(id: number, payload: UpdateEventTemplateDTO): Promise<EventTemplate> {
    const { data } = await api.put(`${ENDPOINT}/${id}`, payload);
    return transformEventTemplate(data);
}

export async function deleteEventTemplate(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`);
}

export async function getAllRoles(): Promise<Role[]> {
    const { data } = await api.get(`${ENDPOINT}/roles`);
    return data;
}
import api from 'src/lib/api-client';
import Shift from 'src/types/shift';

const ENDPOINT = '/eventattendance';

type NewShift = {
    eventId: number,
    role: number,
    fromDate: Date,
    toDate: Date,
    amount: number
}

export async function createShift(payload: NewShift): Promise<void> {
    const { data } = await api.post(`${ENDPOINT}/create`, payload);
    return data;
}

type ShiftResponse = {
    id: number,
    eventId: number,
    eventName: string,
    role: number,
    roleName: string,
    userPhone: string | undefined,
    userName: string | undefined,
    fromDate: string,
    toDate: string
}

function transformShift(data: ShiftResponse): Shift {
    return {
        id: data.id,
        eventId: data.eventId,
        eventName: data.eventName,
        role: data.role,
        roleName: data.roleName,
        userPhone: data.userPhone,
        userName: data.userName,
        fromDate: new Date(data.fromDate),
        toDate: new Date(data.toDate)
    };
}

export async function getShift(id: number): Promise<Shift> {
    const { data } = await api.get(`${ENDPOINT}/${id}`);
    return transformShift(data);
}

export async function getAllShifts(): Promise<Shift[]> {
    const { data } = await api.get(ENDPOINT);
    return data.map((shift: ShiftResponse) => transformShift(shift));
}

export async function deleteShift(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/delete/${id}`);
}

export async function updateShift(id: number, payload: Partial<Shift>): Promise<Shift> {
    const { data } = await api.put(`${ENDPOINT}/update/${id}`, payload);
    return transformShift(data);
}

type ShiftSignUp = {
    user_phone: string,
    eventId: number
}

export async function signUpForShift(payload: ShiftSignUp): Promise<void> {
    await api.post(ENDPOINT, payload);
}

type EventResponse = {
    id: number,
    name: string,
}

function transformEvent(data: EventResponse) {
    return {
        id: data.id,
        name: data.name
    }
}

export async function getAllEvents(): Promise<Event[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((event: EventResponse) => transformEvent(event));
}

import api from 'src/lib/api-client';
import Shift from 'src/types/shift'
import Event from 'src/types/event'

const ENDPOINT = '/eventattendance';

type NewShift = {
    eventId:number,
    role:number,
    fromDate:Date,
    toDate:Date,
    amount:number
}


export async function createShift(payload: NewShift): Promise<void> {
    const { data } = await api.post(`/eventattendance/create`, payload);

    return data;
}

type ShiftResponse = {
    user_phone: string,
    event: string,
    role: string,
    shiftId: number
}

function transformShift(data: ShiftResponse) {
    return {
        user_phone: data.user_phone,
        event: data.event,
        role: data.role,
        shiftId: data.shiftId
    }
}

export async function getShift(id: number): Promise<Shift> {
    const { data } = await api.get(ENDPOINT + "/" + id);

    return transformShift(data);
}

export async function getAllShift(): Promise<Shift[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((shift: ShiftResponse) => transformShift(shift));
}

export async function deleteShift(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/delete/${id}`);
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
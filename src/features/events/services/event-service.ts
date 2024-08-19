import api from 'src/lib/api-client';
import Event from 'src/types/event'
import Shift from 'src/types/shift';

const ENDPOINT = 'event';

type CreateEventInput = {
    name: string,
    description: string,
    fromDate: Date,
    toDate: Date,
    hidden: number,
    creator: string,
    eventTypeId: number
}

type EventCreated = {
    eventId: number
}

export async function createEvent(payload: CreateEventInput): Promise<EventCreated> {
    const { data } = await api.post(ENDPOINT, payload);

    return data;
}   

type RawEventData = {
    id: number,
    name: string,
    description: string,
    createdDate: string,
    creator: string,
    eventType: number,
    eventTypeDetails: {
        id: number,
        approveFirst: boolean,
        hiddenPublick: number,
        hiddenShift: number,
        intern: number,
        name: string,
    }
    fromDate: string,
    toDate: string,
    hidden: number,
    eventAttendances: {
        eventId: number,
        userPhone: string,
        userName: string,
        roleDescription: string,
    }[]
}

function transformEvent({ createdDate, fromDate, toDate, ...other }: RawEventData) {
    return {
        createdDate: new Date(createdDate),
        fromDate: new Date(fromDate),
        toDate: new Date(toDate),
        ...other
    }
}

export async function getEvent(id: number): Promise<Event> {
    const { data } = await api.get(ENDPOINT + "/" + id); 

    return transformEvent(data);
} 

export async function getAllEvents(): Promise<Event[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((event: RawEventData) => transformEvent(event));
}

type UpdateEventInput = {
    id: number,
    name: string,
    description: string,
    fromDate: Date,
    toDate: Date,
    hidden: number,
    eventTypeId: number,
}

export async function updateEvent({ id, ...payload }: UpdateEventInput): Promise<Event> {
    const { data } = await api.put(`${ENDPOINT}/${id}`, payload);

    return transformEvent(data);
}

export async function deleteEvent(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`);
}

type EventSignUp = {
    eventId: number
    userPhone: string,
    role: number,
}

export async function signUpForEvent({ eventId, ...payload }: EventSignUp): Promise<void> {
    await api.post(`eventattendance/${eventId}/register`, payload);
}

type CreateEventShiftsInput = {
    eventId: number,
    role: number,
    fromDate: Date,
    toDate: Date,
    amount: number
}

export async function createEventShifts(payload: CreateEventShiftsInput): Promise<void> {
    await api.post("/eventattendance/create", payload);
}

type RawEventShiftData = {
    id: number,
    eventId: number,
    eventName: string,
    role: number,
    roleName: string,
    userPhone?: string,
    userName?: string,
    from: string,
    to: string
}

function transformEventShift(data: RawEventShiftData): Shift {
    return {
        ...data,
        fromDate: new Date(data.from),
        toDate: new Date(data.to),
    }
}

export async function getEventShifts(eventId: number): Promise<Shift[]> {
    const { data } = await api.get(`${ENDPOINT}/${eventId}/shifts`);

    return data.map((shift: RawEventShiftData) => transformEventShift(shift));
} 

type UpdateEventShiftsInput = {
    eventId: number,
    payload: Shift[]
}

export async function updateEventShifts({ eventId, payload }: UpdateEventShiftsInput): Promise<Shift[]> {
    const { data } = await api.put(`${ENDPOINT}/${eventId}/shifts`, payload);

    return data.map((shift: RawEventShiftData) => transformEventShift(shift));
}



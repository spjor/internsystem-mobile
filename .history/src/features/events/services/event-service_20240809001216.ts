import api from 'src/lib/api-client';
import Event from 'src/types/event'

const ENDPOINT = 'event';

type NewEvent = {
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

export async function createEvent(payload: NewEvent): Promise<EventCreated> {
    const { data } = await api.post(ENDPOINT, payload);

    return data;
}   

type RawEventShiftData = {
    id: number,
    roleId: number,
    from: string,
    to: string,
    amount: number 
    users: { name: string, phone: string }
}

function transformEventShift({ from, to, ...other }: RawEventShiftData) {
    return {
        from: new Date(from),
        to: new Date(to),
        ...other
    }
}

type RawEventData = {
    id: number,
    name: string,
    description: string,
    type: string,
    hidden?: number,
    fromDate: string, 
    toDate: string,
    shifts?: RawEventShiftData[]
}

function transformEvent({ fromDate, toDate, shifts, ...other }: RawEventData) {
    return {
        fromDate: new Date(fromDate),
        toDate: new Date(toDate),
        shifts: shifts ? shifts.map((shift) => transformEventShift(shift)) : [],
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

export async function updateEvent({ id, ...payload }: Event): Promise<Event> {
    // Convert Date objects to ISO strings
    const updatedPayload = {
        ...payload,
        fromDate: payload.fromDate.toISOString(),
        toDate: payload.toDate.toISOString()
    };
    const { data } = await api.put(`${ENDPOINT}/${id}`, updatedPayload);

    return transformEvent(data);
}



export async function deleteEvent(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`);
}

type EventSignUp = {
    userPhone: string,
    eventId: number
}

export async function signUpForEvent(payload: EventSignUp): Promise<void> {
    await api.post(ENDPOINT, payload);
}

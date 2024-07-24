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

type EventResponse = {
    id: number,
    name: string,
    description: string,
    type: string,
    fromDate: string,
    toDate: string
}

function transformEvent(data: EventResponse) {
    return {
        id: data.id,
        name: data.name,
        description: data.description,
        type: data.type,
        fromDate: new Date(data.fromDate),
        toDate: new Date(data.toDate)
    }
}

export async function getEvent(id: number): Promise<Event> {
    const { data } = await api.get(ENDPOINT + "/" + id); 

    return transformEvent(data);
} 

export async function getAllEvents(): Promise<Event[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((event: EventResponse) => transformEvent(event));
}

type EventSignUp = {
    userPhone: string,
    eventId: number
}

export async function signUpForEvent(payload: EventSignUp): Promise<void> {
    await api.post(ENDPOINT, payload);
}

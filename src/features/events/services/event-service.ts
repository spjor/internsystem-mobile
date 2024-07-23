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

type UnparsedEvent = {
    id: number,
    name: string,
    description: string,
    type: string,
    fromDate: string,
    toDate: string
}

function parseEvent(unparsed: UnparsedEvent) {
    return {
        id: unparsed.id,
        name: unparsed.name,
        description: unparsed.description,
        type: unparsed.type,
        fromDate: new Date(unparsed.fromDate),
        toDate: new Date(unparsed.toDate)
    }
}

export async function getEvent(id: number): Promise<Event> {
    const { data } = await api.get(ENDPOINT + "/" + id); 

    return parseEvent(data);
} 

export async function getAllEvents(): Promise<Event[]> {
    const { data } = await api.get(ENDPOINT);

    return data.map((event: UnparsedEvent) => parseEvent(event));
}

type EventSignUp = {
    userPhone: string,
    eventId: number
}

export async function signUpForEvent(payload: EventSignUp): Promise<void> {
    await api.post(ENDPOINT, payload);
}

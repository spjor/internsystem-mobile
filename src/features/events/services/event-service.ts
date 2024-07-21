import api from 'src/lib/api-client';
import Event from 'src/types/event'

const ENDPOINT = 'event';

type CreateEventInput = Omit<Event, "id"> 

export async function createEvent(payload: CreateEventInput): Promise<Event> {
    const { data } = await api.post(ENDPOINT, payload);

    return data;
}   

export async function getEvent(id: number): Promise<Event> {
    const { data } = await api.get(ENDPOINT + "/" + id); 

    return data;
} 

export async function getAllEvents(): Promise<Event[]> {
    const { data } = await api.get(ENDPOINT);

    return data;
}

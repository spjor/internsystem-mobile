import api from 'src/lib/api-client';

export type EventType = {
    id: number;
    name: string;
    approveFirst: boolean;
    hiddenPublic: number;
    hiddenShift: number;
    intern: number;
}

export async function getEventTypes(): Promise<EventType[]> {
    const { data } = await api.get('eventtype');
    return data;
}
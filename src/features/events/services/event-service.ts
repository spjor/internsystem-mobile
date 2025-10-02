import api from 'src/lib/api-client';
import Event from 'src/types/event'
import Shift from 'src/types/shift';

const ENDPOINT = 'event';

type CreateEventInput = {
    name: string,
    description: string | "",
    fromDate: Date,
    toDate: Date,
    creator: string,
    eventTypeId: number,
    eventTemplateId?: number
}

type EventCreated = {
    eventId: number
}

export async function createEvent(payload: CreateEventInput): Promise<EventCreated> {
    const adjustedPayload = {
        ...payload,
        fromDate: new Date(payload.fromDate.getTime() - payload.fromDate.getTimezoneOffset() * 60000),
        toDate: new Date(payload.toDate.getTime() - payload.toDate.getTimezoneOffset() * 60000)
    };
    
    const { data } = await api.post(ENDPOINT, adjustedPayload);
    return data;
}

type RawEventData = {
    id: number,
    name: string,
    description?: string,
    createdDate: string,
    creator: string,
    eventType: number,
    eventTypeDetails: {
        id: number,
        approveFirst: boolean,
        hiddenPublic: boolean,
        hiddenShift: boolean,
        intern: boolean,
        name: string,
    }
    fromDate: string,
    toDate: string,
    eventTemplateId?: number,
    eventTemplateDetails?: {
        id: number,
        name: string,
        description?: string,
        defaultDurationHours?: number,
        createdDate: string,
        requiredRoles?: {
            id: number,
            eventTemplateId: number,
            roleId: number,
            requiredCount: number,
            roleName?: string,
            roleDescription?: string,
        }[]
    },
    eventAttendances: {
        eventId: number,
        userPhone: string,
        userName: string,
        roleDescription: string,
    }[]
}

function transformEvent({ createdDate, fromDate, toDate, description, eventTemplateDetails,...other }: RawEventData) {
    return {
        createdDate: new Date(createdDate),
        fromDate: new Date(fromDate),
        toDate: new Date(toDate),
        description: description ?? '',
        eventTemplateDetails: eventTemplateDetails ? {
            ...eventTemplateDetails,
            createdDate: new Date(eventTemplateDetails.createdDate)
        } : undefined,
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
    eventTypeId: number,
    eventTemplateId?: number
}

export async function updateEvent({ id, ...payload }: UpdateEventInput): Promise<Event> {
    const { data } = await api.put(`${ENDPOINT}/${id}`, payload);

    return transformEvent(data);
}

export async function deleteEvent(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`);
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
    fromDate: string,
    toDate: string,
}

function transformEventShift(shift: RawEventShiftData): Shift {
    return {
        ...shift,
        fromDate: new Date(shift.fromDate),
        toDate: new Date(shift.toDate)
    }
}

export async function getEventShifts(eventId: number): Promise<Shift[]> {
    const { data } = await api.get(`${ENDPOINT}/${eventId}/shifts`);
    
    const shifts = data.map((shift: RawEventShiftData) => (transformEventShift(shift)));

    return shifts;
}

type UpdateEventShiftInput = {
    id: number,
    eventId: number,
    role: number,
    userPhone?: string,
    fromDate: Date,
    toDate: Date
}

export async function updateEventShift({ id, ...payload }: UpdateEventShiftInput): Promise<Shift> {
    const adjustedPayload = {
        ...payload,
        fromDate: new Date(payload.fromDate.getTime() - payload.fromDate.getTimezoneOffset() * 60000),
        toDate: new Date(payload.toDate.getTime() - payload.toDate.getTimezoneOffset() * 60000)
    };
    
    const { data } = await api.put(`shift/${id}`, adjustedPayload);
    const shift = transformEventShift(data);
    return shift;
}

export async function deleteEventShift(id: number): Promise<Shift> {
    const { data } = await api.delete(`shift/${id}`);

    const shift = transformEventShift(data);
    
    return shift;
}

type ShiftRequestStatus = "accepted" | "pending" | "declined";
 
export async function requestJoinShift(shiftId: number): Promise<ShiftRequestStatus> {
    const { data } = await api.post(`shift/${shiftId}/join`);
    
    return data.status;
}

type CloneEventInput = {
    name: string,
    description: string,
    fromDate: Date,
    toDate: Date,
    creator: string,
    eventTypeId: number,
}

export async function cloneEvent(sourceEventId: number, payload: CloneEventInput): Promise<EventCreated> {
    const adjustedPayload = {
        ...payload,
        fromDate: new Date(payload.fromDate.getTime() - payload.fromDate.getTimezoneOffset() * 60000),
        toDate: new Date(payload.toDate.getTime() - payload.toDate.getTimezoneOffset() * 60000)
    };
    
    const { data } = await api.post(`event/clone/${sourceEventId}`, adjustedPayload);
    return data;
}

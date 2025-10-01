import { useQuery } from "@tanstack/react-query";
import { getEventShifts } from "../services/event-service";

const QUERY_KEY = ["event", "shifts"];

export function getQueryKey(eventId?: number) {
    return eventId ? [...QUERY_KEY, eventId] : QUERY_KEY;
}

export default function useEventShifts(eventId: number) {
    const query = useQuery({
        queryKey: getQueryKey(eventId),
        queryFn: () => getEventShifts(eventId),
        enabled: !!eventId
    })

    return query;
} 
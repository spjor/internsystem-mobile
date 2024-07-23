import { useQuery } from "@tanstack/react-query";
import { getAllEvents } from "../services/event-service";

const QUERY_KEY = 'events';

export function getQueryKey(page?: string) {
    if(page) {
        return [QUERY_KEY];
    }

    return [QUERY_KEY, page];
}

export default function useEvents() {
    const query = useQuery({
        queryKey: getQueryKey(), 
        queryFn: getAllEvents
    });

    return query;
}
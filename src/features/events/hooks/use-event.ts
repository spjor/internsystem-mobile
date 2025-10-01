import { useQuery } from "@tanstack/react-query";
import { getEvent } from "../services/event-service";

const QUERY_KEY = 'event';

export function getQueryKey(id?: number) {
    if(!id) {
        return [QUERY_KEY];
    }

    return [QUERY_KEY, id];
}

export default function useEvent(id: number) {
    const query = useQuery({
        queryKey: getQueryKey(id), 
        queryFn: () => getEvent(id),
        enabled: !!id
    });

    return query;
}

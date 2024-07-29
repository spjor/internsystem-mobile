import { useQuery } from "@tanstack/react-query";
import { getShift } from "../services/shift-service";

const QUERY_KEY = 'shift';

export function getQueryKey(id: number) {
    if(id) {
        return [QUERY_KEY];
    }

    return [QUERY_KEY, id];
}

export default function useShift(id: number) {
    const query = useQuery({
        queryKey: getQueryKey(id),
        queryFn: () => getShift(id)
    });

    return query;
}
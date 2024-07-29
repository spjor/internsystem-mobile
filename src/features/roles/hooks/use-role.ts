import { useQuery } from "@tanstack/react-query";
import { getRole } from "../services/role-service";

const QUERY_KEY = 'role';

export function getQueryKey(id: number) {
    if(id) {
        return [QUERY_KEY];
    }

    return [QUERY_KEY, id];
}

export default function useRole(id: number) {
    const query = useQuery({
        queryKey: getQueryKey(id),
        queryFn: () => getRole(id)
    });

    return query;
}
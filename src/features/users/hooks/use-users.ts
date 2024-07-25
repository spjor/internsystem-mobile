
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "src/features/users/services/user-service";

const QUERY_KEY = 'users';

export function getQueryKey(page?: string) {
    if(page) {
        return [QUERY_KEY, page];
    }

    return [QUERY_KEY];
}

export default function useUsers() {
    const query = useQuery({
        queryKey: getQueryKey(), 
        queryFn: getAllUsers
    });

    return query;
}
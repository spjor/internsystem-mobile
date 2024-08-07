import { useQuery } from '@tanstack/react-query';
import { getAllEvents } from '../services/shift-service';


const QUERY_KEY = 'shifts';

function getQueryKey() {
    return [QUERY_KEY];
}

export default function useRoles() {
    return useQuery({
        queryKey: getQueryKey(),
        queryFn: getAllEvents,
    });
}

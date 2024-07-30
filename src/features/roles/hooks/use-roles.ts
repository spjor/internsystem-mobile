import { useQuery } from '@tanstack/react-query';
import { getAllRole } from '../services/role-service';

const QUERY_KEY = 'roles';

function getQueryKey() {
    return [QUERY_KEY];
}

export default function useRoles() {
    return useQuery({
        queryKey: getQueryKey(),
        queryFn: getAllRole,
    });
}

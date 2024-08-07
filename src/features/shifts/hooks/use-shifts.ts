import { useQuery } from '@tanstack/react-query';
import { getAllShifts } from '../services/shift-service';
import Shift from 'src/types/shift';

const QUERY_KEY = 'shifts';

function getQueryKey() {
    return [QUERY_KEY];
}

export default function useShifts() {
    return useQuery<Shift[]>({
        queryKey: getQueryKey(),
        queryFn: getAllShifts,
    });
}

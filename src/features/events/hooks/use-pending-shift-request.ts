import { useQuery } from '@tanstack/react-query';
import { getPendingShiftRequests } from 'src/features/shifts/services/shift-service';

export default function usePendingShiftRequests() {
    return useQuery({
        queryKey: ['shift-requests', 'pending'],
        queryFn: getPendingShiftRequests,
        refetchInterval: 30000,
    });
}
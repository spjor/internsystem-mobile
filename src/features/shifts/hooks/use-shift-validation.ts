import { useMemo } from 'react';
import useAuth from 'src/hooks/use-auth';
import Shift from 'src/types/shift';

export default function useShiftValidation(shifts: Shift[]) {
    const { getUserRolles, getUserId } = useAuth();
    
    const userRoles = getUserRolles();
    const userId = getUserId();

    return useMemo(() => {
        const isUserAlreadyAssigned = () => {
            return shifts?.some(shift => shift.userPhone === userId) || false;
        };

        const hasRequiredRole = (shift: Shift) => {
            return userRoles.includes(shift.roleName);
        };

        const getShiftButtonState = (shift: Shift) => {
            if (shift.userName) return 'taken';
            if (!hasRequiredRole(shift)) return 'no-role';  
            if (isUserAlreadyAssigned()) return 'already-assigned';
            return 'available';
        };

        return {
            isUserAlreadyAssigned,
            hasRequiredRole,
            getShiftButtonState
        };
    }, [shifts, userRoles, userId]);
}
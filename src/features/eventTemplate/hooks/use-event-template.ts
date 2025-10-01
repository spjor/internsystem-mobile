import { useQuery } from '@tanstack/react-query';
import {getEventTemplates, getAllRoles} from '../service/eventTemplate-service'

const useEventTemplate = () => {
    const {
        data,
        isLoading: isLoadingTemplates,
        isError: isErrorTemplates,
        error: errorTemplates,
        refetch: refetchTemplates
    } = useQuery({
        queryKey: ['eventTemplates'],
        queryFn: getEventTemplates,
    });

    const {
        data: availableRoles,
        isLoading: isLoadingRoles,
        isError: isErrorRoles,
        error: errorRoles,
    } = useQuery({
        queryKey: ['availableRoles'],
        queryFn: getAllRoles,
    });

    const isLoading = isLoadingTemplates || isLoadingRoles;
    const isError = isErrorTemplates || isErrorRoles;
    const error = errorTemplates || errorRoles;

    const refetch = () => {
        refetchTemplates();
    };

    return {
        data,
        availableRoles,
        isLoading,
        isError,
        error,
        refetch
    };
};

export default useEventTemplate;
import { useMutation } from "@tanstack/react-query";
import { deleteEvent } from "src/features/events/services/event-service";

export default function useDeleteEvent() {
    const mutation = useMutation({
        mutationFn: deleteEvent
    });

    return mutation;
}
import { useMutation } from "@tanstack/react-query";
import { updateEvent } from "src/features/events/services/event-service";

export default function useUpdateEvent() {
    const mutation = useMutation({
        mutationFn: updateEvent
    });

    return mutation;
}
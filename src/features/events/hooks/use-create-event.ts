import { useMutation } from "@tanstack/react-query";
import { createEvent } from "../services/event-service";

export default function useCreateEvent() {
    const mutation = useMutation({
        mutationFn: createEvent
    });

    return mutation;
}
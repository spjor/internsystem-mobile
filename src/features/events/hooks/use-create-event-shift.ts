import { useMutation } from "@tanstack/react-query";
import { createEventShifts } from "src/features/events/services/event-service";

export default function useCreateEventShifts() {
    const mutation = useMutation({
        mutationFn: createEventShifts
    });

    return mutation;
}
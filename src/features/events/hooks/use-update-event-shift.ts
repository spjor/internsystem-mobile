import { useMutation } from "@tanstack/react-query";
import { updateEventShift } from "../services/event-service";

export default function useUpdateEventShift() {
    const mutation = useMutation({
        mutationFn: updateEventShift
    });

    return mutation;
}
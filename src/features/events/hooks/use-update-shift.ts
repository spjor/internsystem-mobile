import { useMutation } from "@tanstack/react-query";
import { updateEventShift } from "../services/event-service";

export default function useUpdateShift() {
    const mutation = useMutation({
        mutationFn: updateEventShift
    });

    return mutation;
}
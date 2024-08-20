import { useMutation } from "@tanstack/react-query";
import { deleteEventShift } from "../services/event-service";

export default function useDeleteEventShift() {
    const mutation = useMutation({
        mutationFn: deleteEventShift
    });

    return mutation;
}
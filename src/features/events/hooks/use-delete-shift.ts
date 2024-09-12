import { useMutation } from "@tanstack/react-query";
import { deleteEventShift } from "../services/event-service";

export default function useDeleteShift() {
    const mutation = useMutation({
        mutationFn: deleteEventShift
    });

    return mutation;
}
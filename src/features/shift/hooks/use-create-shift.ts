import { useMutation } from "@tanstack/react-query";
import { createShift } from "../services/shift-service";

export default function useCreateShift() {
    const mutation = useMutation({
        mutationFn: createShift
    });

    return mutation;
}
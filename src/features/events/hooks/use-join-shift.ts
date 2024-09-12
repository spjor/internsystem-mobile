import { useMutation } from "@tanstack/react-query";
import { requestJoinShift } from "../services/event-service";

export default function useJoinShift() {
    const mutation = useMutation({
        mutationFn: requestJoinShift
    });

    return mutation;
}
import { useMutation } from "@tanstack/react-query";
import { signUpForEvent } from "../services/event-service";

export default function useSignUpEvent() {
    const mutation = useMutation({
        mutationFn: signUpForEvent
    });

    return mutation;
}
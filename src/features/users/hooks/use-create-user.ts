import { useMutation } from "@tanstack/react-query";
import { createUser } from "src/features/users/services/user-service";


export default function useCreateUser() {
    const mutation = useMutation({
        mutationFn: createUser
    });

    return mutation;
}
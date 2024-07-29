import { useMutation } from "@tanstack/react-query";
import { createRole } from "../services/role-service";

export default function useCreateRole() {
    const mutation = useMutation({
        mutationFn: createRole
    });

    return mutation;
}
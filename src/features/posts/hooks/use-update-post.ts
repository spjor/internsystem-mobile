import { useMutation } from "@tanstack/react-query";
import { updatePost } from "../services/post-service";

export default function useUpdatePost() {
    const mutation = useMutation({
        mutationFn: updatePost
    });

    return mutation;
}
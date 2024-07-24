import { useMutation } from "@tanstack/react-query";
import { createPost } from "../services/post-service";

export default function useCreatePost() {
    const mutation = useMutation({
        mutationFn: createPost
    });

    return mutation;
}
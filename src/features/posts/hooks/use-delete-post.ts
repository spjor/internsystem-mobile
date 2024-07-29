import { useMutation } from "@tanstack/react-query";
import { deletePost } from "../services/post-service";

export default function useDeletePost() {
    const mutation = useMutation({
        mutationFn: deletePost
    });

    return mutation;
}
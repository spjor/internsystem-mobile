import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../services/post-service";

export default function useDeletePost() {
    const queryClient = useQueryClient();
    
    const mutation = useMutation({
        mutationFn: deletePost,
        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ['posts']
            });
        }
    });
    
    return mutation;
}
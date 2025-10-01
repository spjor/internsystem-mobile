import { useQuery } from "@tanstack/react-query";
import { getPostsByCategory } from "src/features/posts/services/post-service";
import { PostCategory } from "src/types/postCategory";

export default function usePostsByCategory(category: PostCategory) {
    const query = useQuery({
        queryKey: ['posts', 'category', category],
        queryFn: () => getPostsByCategory(category),
        staleTime: 0,
        refetchOnWindowFocus: true,
        refetchOnMount: true,
    });
    
    return query;
}
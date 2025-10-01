import { useQuery } from "@tanstack/react-query";
import { getAllPosts } from "../services/post-service";

const QUERY_KEY = 'posts';

export function getQueryKey(page?: string) {
    if(page) {
        return [QUERY_KEY, page];
    }
    return [QUERY_KEY];
}

export default function usePosts() {
    const query = useQuery({
        queryKey: getQueryKey(),
        queryFn: getAllPosts,
        staleTime: 0, 
        refetchOnWindowFocus: true, 
        refetchOnMount: true,
    });
    
    return query;
}
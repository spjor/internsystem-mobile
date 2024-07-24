import { useQuery } from "@tanstack/react-query";
import { getAllPosts } from "../services/post-service";

const QUERY_KEY = 'events';

export function getQueryKey(page?: string) {
    if(page) {
        return [QUERY_KEY];
    }

    return [QUERY_KEY, page];
}

export default function usePosts() {
    const query = useQuery({
        queryKey: getQueryKey(), 
        queryFn: getAllPosts
    });

    return query;
}
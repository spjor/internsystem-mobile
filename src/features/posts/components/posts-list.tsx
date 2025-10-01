import { Center, Loader, Stack } from "@mantine/core";
import usePosts from "../hooks/use-posts";
import PostEditor from "./post-editor";

interface PostsListProps {
    allowEdit?: boolean
    allowDelete?: boolean
}

export default function PostsList({ allowEdit, allowDelete }: PostsListProps) {
    const { data, isLoading, isError, error } = usePosts();

    if(isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }
    if(isError) {
        return <p>{error.message}</p>;
    }

    const items = data?.map((post) => 
        <PostEditor 
            key={post.id} 
            post={post} 
            allowEdit={allowEdit} 
            allowDelete={allowDelete} 
        />
    );

    return (
        <Stack>
            {items}
        </Stack>
    );
}
import { Center, Loader, Stack } from "@mantine/core";
import usePosts from "../hooks/use-posts";
import PostEditor from "./post-editor";

export default function PostsList() {
    const { data, isLoading, isError, error } = usePosts();

    if(isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if(isError) {
        return <p>{error.message}</p>;
    }

    const items = data?.map((post) => <PostEditor key={post.id} post={post} />);

    return (
        <Stack>
            {items}
        </Stack>
    );
}
import { Stack } from "@mantine/core";
import usePosts from "../hooks/use-posts";
import PostEditor from "./post-editor";

interface PostsListProps {

}

export default function PostsList() {
    const { data } = usePosts();

    const items = data?.map((post) => <PostEditor post={post} />);

    return (
        <Stack>
            {items}
        </Stack>
    );
}
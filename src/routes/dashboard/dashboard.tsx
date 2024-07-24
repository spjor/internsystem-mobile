import { Card, Container, Stack, Title } from "@mantine/core";
import PostEditor from "src/features/posts/components/post-editor";
import CreatePostForm from "src/features/posts/components/create-post-form";
import PostsList from "src/features/posts/components/posts-list";

export default function Dashboard() {

    const post = {
        id: 0,
        text: "TestData",
        date: new Date(),
        poster: { name: "Aleks Testersons", phone:"00000000" },
        title: "TEST",
        visibility: 0
    }

    const onCreatePostSuccess = (id: number) => {

    }

    return (
        <Container size="md">
            <Stack>
                <Card withBorder radius="md">
                    <Title order={4}>
                        Nytt Innlegg
                        </Title>
                    <CreatePostForm onSuccess={onCreatePostSuccess}/>
                </Card>
                <PostsList></PostsList>
                <PostEditor post={post} />
            </Stack>
            <p>dash and board</p>
        </Container>
    );
}

import { Card, Container, Stack, Title } from "@mantine/core";
import CreatePostForm from "src/features/posts/components/create-post-form";
import PostsList from "src/features/posts/components/posts-list";

export default function Dashboard() {

    const onCreatePostSuccess = (id: number) => {

    }

    return (
        <Container size="md">
            <Stack>
                <Card withBorder radius="md" mb="lg">
                    <Title order={4}>
                        Nytt Innlegg
                    </Title>
                    <CreatePostForm onSuccess={onCreatePostSuccess}/>
                </Card>
                <PostsList />
            </Stack>
            <p>dash and board</p>
        </Container>
    );
}

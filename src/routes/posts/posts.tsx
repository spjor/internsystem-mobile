import { Card, Container, Stack, Title } from "@mantine/core";
import CreatePostForm from "src/features/posts/components/create-post-form";
import PostsList from "src/features/posts/components/posts-list";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

export default function Posts() {
    const { getPriviledge }= useAuth();
    
    const allowEdit = getPriviledge() >= Priviledge.SuperUser;
    const allowDelete = getPriviledge() >= Priviledge.SuperUser;

    return (
        <Container size="md">
            <Stack>
                <Card withBorder radius="md" mb="lg">
                    <Title order={4}>
                        Nytt Innlegg
                    </Title>
                    <CreatePostForm onSuccess={() => {}}/>
                </Card>
                <PostsList allowEdit={allowEdit} allowDelete={allowDelete}/>
            </Stack>
        </Container>
    );
}

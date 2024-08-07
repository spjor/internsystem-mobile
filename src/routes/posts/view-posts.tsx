import { Button, Group, Space } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import PostsList from "src/features/posts/components/posts-list";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

export default function ViewPosts() {
    const { getPriviledge }= useAuth();
    
    const allowEdit = getPriviledge() >= Priviledge.SuperUser;
    const allowDelete = getPriviledge() >= Priviledge.SuperUser;

    const navigate = useNavigate();

    const navigateToNewPost = () => navigate("/posts/new");

    return (
        <DefaultPageLayout title="Kunngjøringer" width="50%">
           
                        
            <Space />
            <Group justify="flex-start" >
                <Button onClick={navigateToNewPost}>
                    Nytt innlegg
                </Button>
            </Group>
            <PostsList allowEdit={allowEdit} allowDelete={allowDelete}/>

               
            
         </DefaultPageLayout>
    );
}

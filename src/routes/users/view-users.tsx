import { Button, Group, ScrollArea } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import UsersList from "src/features/users/components/users-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";

export default function ViewUsers() {
    const navigate = useNavigate();

    const handleCreateClick = () => navigate("/users/new");

    return (
        <DefaultPageLayout title={"Frivillige"} width="70%">
            <ProtectedRoute allowed={Priviledge.SuperUser}>
                <Group>
                    <Button onClick={handleCreateClick}>Legg til ny tøffing</Button> 
                </Group>
            </ProtectedRoute>
            <ScrollArea type="auto" offsetScrollbars>
                <UsersList />
            </ScrollArea>

            
        </DefaultPageLayout>
    );
}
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
            <ScrollArea mah="70vh" type="auto" offsetScrollbars>
                <UsersList />
            </ScrollArea>

            <ProtectedRoute allowed={Priviledge.SuperUser}>
                <Group justify="flex-end">
                    <Button onClick={handleCreateClick}>Legg til ny tøffing</Button> 
                </Group>
            </ProtectedRoute>
        </DefaultPageLayout>
    );
}

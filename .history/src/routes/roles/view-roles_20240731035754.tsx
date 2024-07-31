import { Button, Group, ScrollArea } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import RolesList from "src/features/roles/components/roles-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";

export default function ViewRoles() {
    const navigate = useNavigate();

    const handleCreateClick = () => navigate("/roles/new");

    return (
        <DefaultPageLayout title={"Roller"} width={1000}>
            <ScrollArea h="70vh" type="auto">
                <RolesList />
            </ScrollArea>

            <ProtectedRoute allowed={Priviledge.SuperUser}>
                <Group justify="flex-end">
                    <Button onClick={handleCreateClick}>Legg til ny rolle</Button> 
                </Group>
            </ProtectedRoute>
        </DefaultPageLayout>
    );
}

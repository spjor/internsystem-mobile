import { Button, Group, ScrollArea, Box } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import RolesList from "src/features/roles/components/role-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";

export default function ViewRoles() {
    const navigate = useNavigate();

    const handleCreateClick = () => navigate("/roles/new"); 

    return (
        <DefaultPageLayout title={"Roller"} width="70%">
            <Box>
                <Group style={{ marginBottom: '1rem' }}>
                    <ProtectedRoute allowed={Priviledge.SuperUser}>
                        <Button onClick={handleCreateClick}>Legg til ny rolle</Button>
                    </ProtectedRoute>
                </Group>
                <ScrollArea type="auto" offsetScrollbars>
                    <RolesList />
                </ScrollArea>
            </Box>
        </DefaultPageLayout>
    );
}

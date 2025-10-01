import { Button, Group, ScrollArea, Box } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import ShiftsList from "src/features/eventTemplate/components/event-template-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";

export default function ViewEventTemplate() {
    const navigate = useNavigate();

    const handleCreateClick = () => navigate("/event-templates/new"); 
    return (
        <DefaultPageLayout title={"Maler"} width={1000}>
            <Box>
                <Group style={{ marginBottom: '1rem' }}>
                    <ProtectedRoute allowed={Priviledge.SuperUser}>
                        <Button onClick={handleCreateClick}>Legg til ny mal</Button>
                    </ProtectedRoute>
                </Group>
                <ScrollArea h="70vh" type="auto">
                    <ShiftsList />
                </ScrollArea>
            </Box>
        </DefaultPageLayout>
    );
}

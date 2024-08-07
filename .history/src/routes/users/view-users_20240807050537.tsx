import { Button, Group, ScrollArea, Box } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import UsersList from "src/features/users/components/users-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";
import { exportUsersToExcel } from 'src/util/excel-utils'; // Import your util function
import useUsers from 'src/features/users/hooks/use-users'; // Assuming you have a hook to get users
import ExcelButton from 'src/components/buttons/ExcelButton'; // Import the ExcelButton component

export default function ViewUsers() {
    const navigate = useNavigate();
    const { data: users, isLoading, isError, error } = useUsers(); // Use your hook to get users

    const handleCreateClick = () => navigate("/users/new");
    const handleDownloadClick = () => {
        if (users) {
            exportUsersToExcel(users);
        }
    };

    return (
        <DefaultPageLayout title={"Frivillige"} width="70%">
            <Box style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <ScrollArea type="auto" offsetScrollbars>
                    <UsersList />
                </ScrollArea>

                <ProtectedRoute allowed={Priviledge.SuperUser}>
                    <Group justify="flex-end" style={{ marginLeft: 'auto' }}>
                        <Button onClick={handleCreateClick}>Legg til ny tøffing</Button>
                        <ExcelButton onClick={handleDownloadClick} />
                    </Group>
                </ProtectedRoute>
            </Box>
        </DefaultPageLayout>
    );
}

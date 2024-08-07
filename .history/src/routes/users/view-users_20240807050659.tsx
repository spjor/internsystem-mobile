import { Button, Group, ScrollArea, Box } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import UsersList from "src/features/users/components/users-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";
import { exportUsersToExcel } from 'src/util/excel-utils';
import useUsers from 'src/features/users/hooks/use-users';
import ExcelButton from 'src/components/buttons/ExcelButton'; 

export default function ViewUsers() {
    const navigate = useNavigate();
    const { data: users, isLoading, isError, error } = useUsers(); 

    const handleCreateClick = () => navigate("/users/new");
    const handleDownloadClick = () => {
        if (users) {
            exportUsersToExcel(users);
        }
    };

    return (
        <DefaultPageLayout title={"Frivillige"} width="70%">
            <Box>
                <Group position="apart" style={{ marginBottom: '1rem' }}>
                    <ProtectedRoute allowed={Priviledge.SuperUser}>
                        <Button onClick={handleCreateClick}>Legg til ny tøffing</Button>
                    </ProtectedRoute>
                    <ExcelButton onClick={handleDownloadClick} />
                </Group>
                <ScrollArea type="auto" offsetScrollbars>
                    <UsersList />
                </ScrollArea>
            </Box>
        </DefaultPageLayout>
    );
}

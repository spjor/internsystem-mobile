import { Button, Group, ScrollArea } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import UsersList from "src/features/users/components/users-list";
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";
import { useEffect, useState } from "react";
import { getAllUsers } from "src/features/users/services/user-service"; // Assuming you have this function to get all users
import User from "src/types/user";
import { exportUsersToExcel } from "src/util/excel-utils";

export default function ViewUsers() {
    const navigate = useNavigate();
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const usersList = await getAllUsers(); // Fetch all users
            setUsers(usersList);
        };

        fetchUsers();
    }, []);

    const handleCreateClick = () => navigate("/users/new");

    const handleExportClick = () => {
        exportUsersToExcel(users); // Export users to Excel
    };

    return (
        <DefaultPageLayout title={"Frivillige"} width="70%">
            <ScrollArea type="auto" offsetScrollbars>
                <UsersList />
            </ScrollArea>

            <ProtectedRoute allowed={Priviledge.SuperUser}>
                <Group justify="flex-end">
                    <Button onClick={handleExportClick}>Download as Excel</Button> 
                    <Button onClick={handleCreateClick}>Legg til ny tøffing</Button> 
                </Group>
            </ProtectedRoute>
        </DefaultPageLayout>
    );
}

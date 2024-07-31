import { Center, Loader, Table, Button } from "@mantine/core";
import useRoles from "../hooks/use-roles"; 
import { Role } from "src/types/role";

export default function RolesList() {
    const { data, isLoading, isError, error } = useRoles();

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error.message}</p>;
    }

    if (!data || data.length === 0) {
        return <p>No roles available</p>;
    }

    const handleDelete = (roleId: number) => {
        
        console.log(`Delete role with ID: ${roleId}`);
    };

    const rows = data.map((role: Role) => (
        <tr key={role.roleId}>
            <td>{role.description}</td>
            <td>{role.shiftRequirement}</td>
            <td>{role.extraPoints ?? 'N/A'}</td>
            <td>{role.shiftWeight}</td>
            <td>
                <Button variant="outline" color="red" onClick={() => handleDelete(role.roleId)}>X</Button>
            </td>
        </tr>
    ));

    return (
        <Table striped highlightOnHover>
            <thead>
                <tr>
                    <th>Description</th>
                    <th>Shift Requirement</th>
                    <th>Extra Points</th>
                    <th>Shift Weight</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>{rows}</tbody>
        </Table>
    );
}

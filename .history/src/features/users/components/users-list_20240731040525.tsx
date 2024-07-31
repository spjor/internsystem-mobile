import { Center, Loader, Table, ActionIcon } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import useRoles from "src/features/roles/hooks/use-roles"; 
import { Role } from "src/types/role"; 

export default function RolesList() {
    const { data, isLoading, isError, error } = useRoles();

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error?.message || "An error occurred"}</p>;
    }

    if (!data || data.length === 0) {
        return <p>No roles available</p>;
    }

    const rows = data.map((role: Role) => (
        <tr key={role.roleId}>
            <td>{role.description}</td>
            <td>{role.shiftRequirement}</td>
            <td>{role.extraPoints ?? 'N/A'}</td>
            <td>{role.shiftWeight}</td>
            <td>
                <ActionIcon color="red">
                    <IconX size={16} />
                </ActionIcon>
            </td>
        </tr>
    ));

    return (
        <Table striped highlightOnHover withTableBorder>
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

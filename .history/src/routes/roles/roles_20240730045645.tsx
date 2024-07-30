import { Center, Loader, Table } from "@mantine/core";
import useRoles from "src/features/roles/hooks/use-roles"; 
import { Role } from "src/types/role"; 

export default function RolesList() {
    const { data, isLoading, isError, error } = useRoles();

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error?.message || "An error occurred"}</p>; // Handle error gracefully
    }

    if (!data || data.length === 0) {
        return <p>No roles available</p>;
    }

    const rows = data.map((role: Role) => (
        <Table.Tr key={role.RoleId}>
            <Table.Td>{role.Description}</Table.Td>
            <Table.Td>{role.ShiftRequirement}</Table.Td>
            <Table.Td>{role.ExtraPoints ?? 'N/A'}</Table.Td>
            <Table.Td>{role.ShiftWeight}</Table.Td>
        </Table.Tr>
    ));

    return (
        <Table striped highlightOnHover withTableBorder>
            <Table.Thead>
                <Table.Tr>
                    <Table.Th>Description</Table.Th>
                    <Table.Th>Shift Requirement</Table.Th>
                    <Table.Th>Extra Points</Table.Th>
                    <Table.Th>Shift Weight</Table.Th>
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
        </Table>
    );
}

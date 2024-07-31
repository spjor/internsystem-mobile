import { Center, Loader, Table } from "@mantine/core";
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
        <Table.Tr key={role.roleId}>
            <Table.Td>{role.description}</Table.Td>
            <Table.Td>{role.shiftRequirement}</Table.Td>
            <Table.Td>{role.extraPoints ?? 'N/A'}</Table.Td>
            <Table.Td>{role.shiftWeight}</Table.Td>
            <Table.Td>
                <button 
                    style={{
                        border: 'none',
                        background: 'none',
                        color: 'red',
                        cursor: 'pointer',
                        fontSize: '1.2em'
                    }}
                    onClick={() => handleDelete(role.roleId)}
                >
                    X
                </button>
            </Table.Td>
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
                    <Table.Th>Action</Table.Th>
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
        </Table>
    );
}

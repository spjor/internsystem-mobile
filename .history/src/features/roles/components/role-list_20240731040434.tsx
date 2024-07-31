import { Center, Loader, Table } from "@mantine/core";
import useRoles from "../hooks/use-roles"; // Ensure this hook is correctly implemented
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
        // Implement delete logic here, such as calling an API to delete the role
        console.log(`Delete role with ID: ${roleId}`);
    };

    const rows = data.map((role: Role) => (
        <tr key={role.roleId}>
            <td>{role.description}</td>
            <td>{role.shiftRequirement}</td>
            <td>{role.extraPoints ?? 'N/A'}</td>
            <td>{role.shiftWeight}</td>
            <td>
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

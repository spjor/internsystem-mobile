import { useState } from 'react';
import { Center, Loader, Table } from "@mantine/core";
import useRoles from "../hooks/use-roles"; 
import { Role } from "src/types/role";
import RoleModal from '../modals/role-modal';
import { deleteRole } from '../services/role-service';

export default function RolesList() {
    const { data, isLoading, isError, error, refetch } = useRoles();
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [modalOpened, setModalOpened] = useState(false);

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error.message}</p>;
    }

    if (!data || data.length === 0) {
        return <p>No roles available</p>;
    }

    const handleDelete = async (roleId: number) => {
        try {
            await deleteRole(roleId);
            refetch(); // Refresh the list to reflect the changes
        } catch (error) {
            console.error('Failed to delete role:', error);
        }

    };

    const openModal = (role: Role) => {
        setSelectedRole(role);
        setModalOpened(true);
    };

    const handleSave = (updatedRole: Role) => {
        refetch(); 
        setModalOpened(false);
    };

    const rows = data.map((role: Role) => (
        <Table.Tr key={role.roleId} onClick={() => openModal(role)} style={{ cursor: 'pointer' }}>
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
                    onClick={(e) => {
                        e.stopPropagation(); 
                        handleDelete(role.roleId);
                    }}
                >
                    X
                </button>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <>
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

            {selectedRole && (
                <RoleModal
                    opened={modalOpened}
                    onClose={() => setModalOpened(false)}
                    role={selectedRole}
                    onSave={handleSave}
                />
            )}
        </>
    );
}

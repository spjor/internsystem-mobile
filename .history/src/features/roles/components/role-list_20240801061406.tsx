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
        console.log('Deleting role with ID:', roleId); // Debug: Log the role ID being deleted
        try {
            await deleteRole(roleId);
            refetch(); 
        } catch (error) {
            console.error('Failed to delete role:', error);
        }

    };

    const openModal = (role: Role) => {
        console.log('Selected role:', role); // Debug: Log the selected role
        setSelectedRole(role);
        setModalOpened(true);
    };

    const handleSave = (updatedRole: Role) => {
        console.log('Saved role:', updatedRole); // Debug: Log the updated role details
        // Here you would typically make an API call to save the updated role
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

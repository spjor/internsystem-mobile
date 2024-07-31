import { useState } from 'react';
import { Center, Loader, Table } from "@mantine/core";
import useRoles from "../hooks/use-roles"; 
import { Role } from "src/types/role";
import RoleModal from '../modals/role-modal';

export default function RolesList() {
    const { data, isLoading, isError, error } = useRoles();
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

    const handleDelete = (roleId: number) => {
        console.log(`Delete role with ID: ${roleId}`);
    };

    const openModal = (role: Role) => {
        setSelectedRole(role);
        setModalOpened(true);
    };

    const handleSave = (updatedRole: Role) => {
        console.log('Saved role:', updatedRole);
        // Here, you should update the role in your data source (e.g., via an API call)
        setModalOpened(false);
    };

    const rows = data.map((role: Role) => (
        <tr key={role.roleId} onClick={() => openModal(role)}>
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
                    onClick={(e) => {
                        e.stopPropagation(); // Prevents the modal from opening when the delete button is clicked
                        handleDelete(role.roleId);
                    }}
                >
                    X
                </button>
            </td>
        </tr>
    ));

    return (
        <>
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

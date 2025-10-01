import { useState } from 'react';
import { Center, Loader, Table } from "@mantine/core";
import useRoles from "../hooks/use-roles";
import { Role } from "src/types/role";
import RoleModal from '../modals/role-modal';
import { deleteRole } from '../services/role-service';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';

export default function RolesList() {
    const { data, isLoading, isError, error, refetch } = useRoles();
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [modalOpened, setModalOpened] = useState(false);

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Uventet feil: {error.message}</p>;
    }

    if (!data || data.length === 0) {
        return <p>Ingen roller tilgjengelig</p>;
    }

    const handleDelete = async (roleId: number) => {
        try {
            await deleteRole(roleId);
            refetch();
        } catch (error) {
            console.error('Kunne ikke slette rolle:', error);
        }
    };

    const openModal = (role: Role) => {
        setSelectedRole(role);
        setModalOpened(true);
    };

    const handleSave = () => {
        refetch();
        setModalOpened(false);
    };

    const rows = data.map((role: Role) => (
        <Table.Tr key={role.roleId} onClick={() => openModal(role)} style={{ cursor: 'pointer' }}>
            <Table.Td>{role.description}</Table.Td>
            <Table.Td>{role.shiftRequirement}</Table.Td>
            <Table.Td>{role.shiftWeight}</Table.Td>
            <Table.Td>
                <IconDeleteButton
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(role.roleId);
                    }}
               />
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <>
            <Table striped highlightOnHover withTableBorder>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Beskrivelse</Table.Th>
                        <Table.Th>Skiftkrav</Table.Th>
                        <Table.Th>Skiftvekt</Table.Th>
                        <Table.Th>Handling</Table.Th>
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
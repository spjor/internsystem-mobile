import { useState } from 'react';
import { Center, Loader, Table } from "@mantine/core";
import useShifts from "../hooks/use-shifts";
import Shift from 'src/types/shift';
import ShiftModal from '../modals/shift-modal';
import { deleteShift, updateShift } from '../services/shift-service';
import { toDateString, toTimeString } from 'src/util/date-format';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';

export default function ShiftsList() {
    const { data, isLoading, isError, error, refetch } = useShifts();
    const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
    const [modalOpened, setModalOpened] = useState(false);

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error.message}</p>;
    }

    if (!data || data.length === 0) {
        return <p>No shifts available</p>;
    }

    const handleDelete = async (id: number) => {
        try {
            await deleteShift(id);
            refetch();
        } catch (error) {
            console.error('Failed to delete shift:', error);
        }
    };

    const openModal = (shift: Shift) => {
        setSelectedShift(shift);
        setModalOpened(true);
    };

    const handleSave = async (updatedShift: Shift) => {
        try {
            await updateShift(updatedShift.id, updatedShift);
            refetch();
            setModalOpened(false);
        } catch (error) {
            console.error('Failed to update shift:', error);
        }
    };

    const rows = data.map((shift: Shift) => (
        <Table.Tr key={shift.id} onClick={() => openModal(shift)} style={{ cursor: 'pointer' }}>
            <Table.Td>{shift.eventName}</Table.Td>
            <Table.Td>{shift.roleName}</Table.Td>
            <Table.Td>{shift.userName}</Table.Td>
            <Table.Td>{shift.fromDate ? toDateString(new Date(shift.fromDate)) : 'N/A'}</Table.Td>
            <Table.Td>{shift.toDate ? toDateString(new Date(shift.toDate)) : 'N/A'}</Table.Td>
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
                        handleDelete(shift.id);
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
                        <Table.Th>Event</Table.Th>
                        <Table.Th>Role</Table.Th>
                        <Table.Th>User Name</Table.Th>
                        <Table.Th>From Date</Table.Th>
                        <Table.Th>To Date</Table.Th>
                        <Table.Th>Action</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
            </Table>

            {selectedShift && (
                <ShiftModal
                    opened={modalOpened}
                    onClose={() => setModalOpened(false)}
                    shift={selectedShift}
                    onSave={handleSave}
                />
            )}
        </>
    );
}

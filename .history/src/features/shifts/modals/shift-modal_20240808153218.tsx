import { useState, useEffect } from 'react';
import { Modal, TextInput, Button, Select, Group } from '@mantine/core';
import Shift from 'src/types/shift';
import { toDateString, toTimeString } from 'src/util/date-format';
import useEvents from 'src/features/events/hooks/use-events';
import useRoles from 'src/features/roles/hooks/use-roles';
import useUsers from 'src/features/users/hooks/use-users'; 

interface ShiftModalProps {
    opened: boolean;
    onClose: () => void;
    shift: Shift;
    onSave: (updatedShift: Shift) => void; 
}

export default function ShiftModal({ opened, onClose, shift, onSave }: ShiftModalProps) {
    const { data: eventsData, isLoading: isLoadingEvents } = useEvents();
    const { data: rolesData, isLoading: isLoadingRoles } = useRoles();
    const { data: usersData, isLoading: isLoadingUsers } = useUsers(); 

    const [eventId, setEventId] = useState(shift.eventId.toString());
    const [role, setRole] = useState(shift.role.toString());
    const [userPhone, setUserPhone] = useState(shift.userPhone ?? '');
    const [fromDate, setFromDate] = useState(shift.fromDate ? toDateString(shift.fromDate) + ' ' + toTimeString(shift.fromDate) : '');
    const [toDate, setToDate] = useState(shift.toDate ? toDateString(shift.toDate) + ' ' + toTimeString(shift.toDate) : '');

    useEffect(() => {
        setEventId(shift.eventId.toString());
        setRole(shift.role.toString());
        setUserPhone(shift.userPhone ?? '');
        setFromDate(shift.fromDate ? toDateString(shift.fromDate) + ' ' + toTimeString(shift.fromDate) : '');
        setToDate(shift.toDate ? toDateString(shift.toDate) + ' ' + toTimeString(shift.toDate) : '');
    }, [shift]);

    const handleSave = () => {
        const [fromDatePart, fromTimePart] = fromDate.split(' ');
        const [toDatePart, toTimePart] = toDate.split(' ');

        onSave({
            ...shift,
            eventId: parseInt(eventId, 10),
            role: parseInt(role, 10),
            userPhone: userPhone || null,
            fromDate: new Date(`${fromDatePart.split('/').reverse().join('-')}T${fromTimePart}:00`),
            toDate: new Date(`${toDatePart.split('/').reverse().join('-')}T${toTimePart}:00`),
        });
    };

    const userOptions = usersData?.map(user => ({
        value: user.phone, // Set value as phone number
        label: user.name // Display user name
    })) || [];

    return (
        <Modal opened={opened} onClose={onClose} title="Edit Shift">
            <Select
                label="Velg arrangement"
                value={eventId}
                onChange={(value) => setEventId(value || '')}
                data={eventsData?.map(event => ({ value: event.id.toString(), label: event.name })) || []}
                disabled={isLoadingEvents}
            />
            <Select
                label="Rolle"
                value={role}
                onChange={(value) => setRole(value || '')}
                data={rolesData?.map(role => ({ value: role.roleId.toString(), label: role.description })) || []}
                disabled={isLoadingRoles}
            />
            <Select
                label="User"
                value={userPhone}
                onChange={(value) => setUserPhone(value || '')}
                data={userOptions}
                disabled={isLoadingUsers}
            />
            <TextInput
                label="From Date"
                value={fromDate}
                onChange={(e) => setFromDate(e.currentTarget.value)}
            />
            <TextInput
                label="To Date"
                value={toDate}
                onChange={(e) => setToDate(e.currentTarget.value)}
            />
            <Group align="center" style={{ marginTop: '20px' }}>
                <Button onClick={handleSave}>Save</Button>
            </Group>
        </Modal>
    );
}

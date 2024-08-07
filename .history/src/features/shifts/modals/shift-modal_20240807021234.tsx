import React, { useState } from 'react';
import { Modal, TextInput, Button } from '@mantine/core';
import Shift from 'src/types/shift';

interface ShiftModalProps {
    opened: boolean;
    onClose: () => void;
    shift: Shift;
    onSave: (updatedShift: Shift) => void;
}

export default function ShiftModal({ opened, onClose, shift, onSave }: ShiftModalProps) {
    const [eventId, setEventId] = useState(shift.eventId.toString());
    const [role, setRole] = useState(shift.role.toString());
    const [userPhone, setUserPhone] = useState(shift.userPhone);
    const [fromDate, setFromDate] = useState(shift.fromDate.toISOString());
    const [toDate, setToDate] = useState(shift.toDate.toISOString());

    const handleSave = () => {
        onSave({
            ...shift,
            eventId: parseInt(eventId, 10),
            role: parseInt(role, 10),
            userPhone,
            fromDate: new Date(fromDate),
            toDate: new Date(toDate),
        });
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Edit Shift">
            <TextInput
                label="Event ID"
                value={eventId}
                onChange={(e) => setEventId(e.currentTarget.value)}
            />
            <TextInput
                label="Role ID"
                value={role}
                onChange={(e) => setRole(e.currentTarget.value)}
            />
            <TextInput
                label="User Phone"
                value={userPhone}
                onChange={(e) => setUserPhone(e.currentTarget.value)}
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
            <Button onClick={handleSave}>Save</Button>
        </Modal>
    );
}

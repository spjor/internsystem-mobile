// src/features/shifts/modals/shift-modal.tsx
import { Modal, Button, TextInput, DatePicker } from "@mantine/core";
import { useForm } from "@mantine/form";
import { Shift } from "src/types/shift";

interface ShiftModalProps {
    opened: boolean;
    onClose: () => void;
    shift: Shift;
    onSave: () => void;
}

export default function ShiftModal({ opened, onClose, shift, onSave }: ShiftModalProps) {
    const form = useForm({
        initialValues: {
            eventId: shift.eventId,
            roleId: shift.roleId,
            userPhone: shift.userPhone,
            fromDate: shift.fromDate,
            toDate: shift.toDate
        }
    });

    const handleSubmit = (values: typeof form.values) => {
        // Call updateShift API here
        console.log('Updated shift:', values);
        onSave();
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Edit Shift">
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <TextInput label="Event ID" {...form.getInputProps('eventId')} disabled />
                <TextInput label="Role ID" {...form.getInputProps('roleId')} disabled />
                <TextInput label="User Phone" {...form.getInputProps('userPhone')} />
                <DatePicker label="From Date" {...form.getInputProps('fromDate')} />
                <DatePicker label="To Date" {...form.getInputProps('toDate')} />
                <Button type="submit" mt="md">Save</Button>
            </form>
        </Modal>
    );
}

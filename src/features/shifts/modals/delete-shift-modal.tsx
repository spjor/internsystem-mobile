import { Button, Group, Modal, Text } from "@mantine/core";
import { toTimeIntervalString } from "src/util/date-format";
import Shift from "src/types/shift";

interface DeleteShiftModalProps {
    opened: boolean;
    onClose: () => void;
    shiftToDelete: Shift | null;
    eventName?: string;
    onConfirm: () => void;
    isLoading: boolean;
}

export default function DeleteShiftModal({
    opened,
    onClose,
    shiftToDelete,
    eventName,
    onConfirm,
    isLoading
}: DeleteShiftModalProps) {
    return (
        <Modal opened={opened} onClose={onClose} title="Bekreft sletting" size="md">
            {shiftToDelete && (
                <>
                    <Text mb="md">
                        Er du sikker på at du vil slette denne vakten?
                    </Text>
                    
                    <div style={{ 
                        backgroundColor: 'var(--mantine-color-gray-0)', 
                        border: '1px solid var(--mantine-color-gray-3)',
                        borderRadius: '8px',
                        padding: '16px',
                        marginBottom: '16px'
                    }}>
                        <Group mb="xs">
                            <Text fw={500} size="sm">
                                {shiftToDelete.roleName}
                            </Text>
                            {shiftToDelete.userName && (
                                <Text size="sm" c="dimmed">
                                    • {shiftToDelete.userName}
                                </Text>
                            )}
                            {!shiftToDelete.userName && (
                                <Text size="sm" c="orange">
                                    • Ingen påmeldt
                                </Text>
                            )}
                        </Group>
                        <Text size="sm" c="dimmed">
                             {toTimeIntervalString(shiftToDelete.fromDate, shiftToDelete.toDate)}
                        </Text>
                        {eventName && (
                            <Text size="sm" c="dimmed">
                                 {eventName}
                            </Text>
                        )}
                    </div>

                    <Group justify="flex-end">
                        <Button variant="default" onClick={onClose}>
                            Avbryt
                        </Button>
                        <Button color="red" onClick={onConfirm} loading={isLoading}>
                            Slett vakt
                        </Button>
                    </Group>
                </>
            )}
        </Modal>
    );
}
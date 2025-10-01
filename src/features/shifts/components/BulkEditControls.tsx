import { Button, Group, Text } from "@mantine/core";
import { IconEdit, IconX, IconCheck } from "@tabler/icons-react";
import Shift from "src/types/shift";

interface BulkEditControlsProps {
    bulkEditMode: boolean;
    selectedShifts: number[];
    data: Shift[];
    canEditShifts: boolean;
    onToggleBulkMode: () => void;
    onSelectAll: () => void;
    onOpenBulkEdit: () => void;
}

export default function BulkEditControls({
    bulkEditMode,
    selectedShifts,
    data,
    canEditShifts,
    onToggleBulkMode,
    onSelectAll,
    onOpenBulkEdit
}: BulkEditControlsProps) {
    
    if (!canEditShifts || data.length <= 1) return null;

    return (
        <Group justify="space-between" mb="md">
            {bulkEditMode ? (
                <Group>
                    <Button 
                        variant="outline" 
                        leftSection={<IconX size={16} />}
                        onClick={onToggleBulkMode}
                    >
                        Avbryt
                    </Button>
                    <Button
                        variant="light"
                        onClick={onSelectAll}
                    >
                        {selectedShifts.length === data.length ? 'Fjern alle' : 'Velg alle'}
                    </Button>
                    <Text size="sm" c="dimmed">
                        {selectedShifts.length} av {data.length} valgt
                    </Text>
                </Group>
            ) : (
                <Button 
                    variant="light"
                    leftSection={<IconEdit size={16} />}
                    onClick={onToggleBulkMode}
                >
                    Masseredigering
                </Button>
            )}
            
            {bulkEditMode && (
                <Button 
                    onClick={onOpenBulkEdit}
                    disabled={selectedShifts.length === 0}
                    leftSection={<IconCheck size={16} />}
                >
                    Rediger {selectedShifts.length} vakter
                </Button>
            )}
        </Group>
    );
}
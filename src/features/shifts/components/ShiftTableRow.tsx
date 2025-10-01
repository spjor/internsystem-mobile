import { Button, Group, Table } from "@mantine/core";
import { toTimeIntervalString } from "src/util/date-format";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import IconEditButton from "src/components/buttons/IconEditButton";
import Shift from "src/types/shift";

interface ShiftTableRowProps {
    shift: Shift;
    buttonState: 'taken' | 'no-role' | 'already-assigned' | 'available' | 'pending' | 'user-working';
    isSelected: boolean;
    bulkEditMode: boolean;
    canEditShifts: boolean;
    canViewAssignedPersons: boolean;
    onJoinClick: (shift: Shift) => void;
    onEditClick: (shift: Shift) => void;
    onDeleteClick: (shift: Shift) => void;
    onShiftSelect: (shiftId: number) => void;
}

export default function ShiftTableRow({
    shift,
    buttonState,
    isSelected,
    bulkEditMode,
    canEditShifts,
    canViewAssignedPersons,
    onJoinClick,
    onEditClick,
    onDeleteClick,
    onShiftSelect
}: ShiftTableRowProps) {
   
    const getButtonConfig = () => {
        switch (buttonState) {
            case 'taken':
                return { 
                    content: canViewAssignedPersons ? shift.userName : "Opptatt", 
                    props: null 
                };
            case 'no-role':
                return {
                    content: "Mangler rolle",
                    props: { variant: "light", size: "compact-xs", disabled: true, color: "gray" }
                };
            case 'already-assigned':
                return {
                    content: "Allerede påmeldt",
                    props: { variant: "light", size: "compact-xs", disabled: true, color: "gray" }
                };
            case 'available':
                return {
                    content: "Meld på",
                    props: { variant: "light", size: "compact-xs", onClick: () => onJoinClick(shift) }
                };
            case 'pending':
                return {
                    content: "Venter på svar",
                    props: { variant: "light", size: "compact-xs", disabled: true, color: "yellow" }
                };
            case 'user-working':
                return {
                    content: "Du jobber",
                    props: { variant: "filled", size: "compact-xs", disabled: true, color: "green" }
                };
            default:
                return { content: "Ukjent", props: { disabled: true } };
        }
    };

    const { content, props } = getButtonConfig();

    return (
        <Table.Tr
            style={{
                backgroundColor: bulkEditMode && isSelected ? 'var(--mantine-color-blue-0)' : undefined
            }}
        >
            {bulkEditMode && (
                <Table.Td>
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onShiftSelect(shift.id)}
                    />
                </Table.Td>
            )}
            <Table.Td>{toTimeIntervalString(shift.fromDate, shift.toDate)}</Table.Td>
            <Table.Td>{shift.roleName}</Table.Td>
            
            <Table.Td>
                {props ? <Button {...props}>{content}</Button> : content}
            </Table.Td>
            
            <Table.Td>
                <Group align="center" justify="flex-end">
                    {!bulkEditMode && canEditShifts && (
                        <>
                            <IconEditButton onClick={() => onEditClick(shift)} variant="subtle" size="xs" />
                            <IconDeleteButton onClick={() => onDeleteClick(shift)} size="xs" />
                        </>
                    )}
                </Group>
            </Table.Td>
        </Table.Tr>
    );
}
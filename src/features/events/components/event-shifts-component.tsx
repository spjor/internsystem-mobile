import { Button, Loader, Table } from "@mantine/core";
import useEventShifts from "../hooks/use-event-shifts";
import { toTimeIntervalString } from "src/util/date-format";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import Shift from "src/types/shift";
import useUpdateEventShift from "../hooks/use-update-event-shift";
import useDeleteEventShift from "../hooks/use-delete-event-shift";
import useAuth from "src/hooks/use-auth";
import queryClient from "src/lib/react-query";

interface EventShiftsComponentProps {
    eventId: number
}

export default function EventShiftsComponent({ eventId }: EventShiftsComponentProps) {
    const { data, isLoading, isError, error } = useEventShifts(eventId);
    const updateShift = useUpdateEventShift();
    const deleteShift = useDeleteEventShift();
    
    const { getUserId } = useAuth();

    if(isLoading) {
        return <Loader />
    }

    if(isError) {
        <p>{error.message}</p>
    }

    if(!data) {
        return <p>?</p>;
    }

    const invalidateShiftQuery = () => {
        queryClient.invalidateQueries({
            queryKey: ["event", "shifts", eventId]
        })
    }

    const handleSignUpClick = (shift: Shift) => {
        shift.userPhone = getUserId();

        updateShift.mutate(shift,
            {
                onSuccess: () => {
                    invalidateShiftQuery();
                }
            }
        )
    }

    const handleDeleteClick = (shift: Shift) => {
        deleteShift.mutate(shift.id,
            {
                onSuccess: () => {
                    invalidateShiftQuery();
                }
            }
        )
    } 

    const items = data.map((shift) => (
        <Table.Tr key={"shift-list-item " + shift.id}>
            <Table.Td>{toTimeIntervalString(shift.fromDate, shift.toDate)}</Table.Td>
            <Table.Td>{shift.roleName}</Table.Td>
            <Table.Td>
                {shift.userName
                    ? shift.userName
                    : <Button onClick={() => handleSignUpClick(shift)} variant="light" size="compact-xs">Meld på</Button>}
            </Table.Td>
            <Table.Td>
                <IconDeleteButton onClick={() => handleDeleteClick(shift)} size="xs" />
            </Table.Td>
        </Table.Tr>
    ))

    return (
        <Table>
            {items}
        </Table>
    );
}
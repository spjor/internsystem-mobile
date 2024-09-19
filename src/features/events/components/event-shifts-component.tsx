import { Button, Dialog, Group, Loader, Modal, Table, Text } from "@mantine/core";
import useEventShifts from "../hooks/use-event-shifts";
import { toTimeIntervalString } from "src/util/date-format";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import Shift from "src/types/shift";
import useDeleteEventShift from "../hooks/use-delete-shift";
//import useAuth from "src/hooks/use-auth";
import queryClient from "src/lib/react-query";
import { useState } from "react";
import IconEditButton from "src/components/buttons/IconEditButton";
import { useDisclosure } from "@mantine/hooks";
import EditShiftForm from "./edit-shift-form";
import useJoinShift from "../hooks/use-join-shift";

interface EventShiftsComponentProps {
    eventId: number
}

export default function EventShiftsComponent({ eventId }: EventShiftsComponentProps) {
    const { data, isLoading, isError, error } = useEventShifts(eventId);
    const joinShift = useJoinShift();
    const deleteShift = useDeleteEventShift();

    
   
    //const { getUserId } = useAuth();

    const [selectedShift, setSelectedShift] = useState<Shift>();
    const [editShiftOpened, { open: openEditShift, close: closeEditShift }] = useDisclosure(false);

    // eslint-disable-next-line
    // @ts-ignore
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    let dialogText = "";
    const [dialogOpened, { open: openDialog, close: closeDialog }] = useDisclosure(false);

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

    const handleJoinClick = (shift: Shift) => {
        joinShift.mutate(shift.id,
            {
                onSuccess: (data) => {
                    dialogText = data;
                    openDialog();
                    invalidateShiftQuery();
                }
            }
        )
    }

    const handleEditClick = (shift: Shift) => {
        setSelectedShift(shift);
        openEditShift();
    }

    const handleEditSuccess = () => {
        closeEditShift();
        invalidateShiftQuery();
    }

    const handleDeleteClick = (shift: Shift) => {
        deleteShift.mutate(shift.id, 
            {
                onSuccess: () => {
                    invalidateShiftQuery();
                }
        })
    } 

    const items = data.map((shift) => {

        return (
            <Table.Tr key={"shift-list-item " + shift.id}>
                <Table.Td>{toTimeIntervalString(shift.fromDate, shift.toDate)}</Table.Td>
                <Table.Td>{shift.roleName}</Table.Td>
                <Table.Td>
                    {shift.userName
                        ? shift.userName
                        : <Button onClick={() => handleJoinClick(shift)} variant="light" size="compact-xs">Meld på</Button>}
                </Table.Td>
                <Table.Td>
                    <Group align="center" justify="flex-end">
                    <IconEditButton onClick={() => handleEditClick(shift)} variant="subtle" size="xs" />
                    <IconDeleteButton onClick={() => handleDeleteClick(shift)} size="xs" />
                    </Group>
                </Table.Td>
            </Table.Tr>
        )
    });

    return (
        <Table>
            <Modal miw="300" opened={editShiftOpened} onClose={closeEditShift} title="Meld på vakt" size="auto">
                {selectedShift && 
                    <EditShiftForm
                        shift={selectedShift}
                        onSuccess={handleEditSuccess} 
                    />
                }
            </Modal>
            <Dialog opened={dialogOpened} withCloseButton onClose={closeDialog} size="lg" radius="md">
                <Text>Forespørsel sendt</Text>
            </Dialog>
            {items}
        </Table>
    );
}
import { Button, Card, Divider, Flex, Group, Modal, Stack, Text, Paper, Alert } from "@mantine/core";
import { useState } from "react";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import EventInfoComponent from "src/features/events/components/event-info-component";
import EventsCalendar from "src/features/events/components/events-calendar"
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";
import { useNavigate } from "react-router-dom";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import { useDisclosure } from "@mantine/hooks";
import EditEventForm from "src/features/events/components/edit-event-form";
import useDeleteEvent from "src/features/events/hooks/use-delete-event";
import queryClient from "src/lib/react-query";
import CreateEventShiftsForm from "src/features/events/components/create-event-shifts-form";
import useEvent from "src/features/events/hooks/use-event";
import CloneEventForm from "src/features/events/components/clone-event-form";
import useEventShifts from "src/features/events/hooks/use-event-shifts";
import { toTimeIntervalString } from "src/util/date-format";

export default function ViewEvents() {
    const [eventId, setEventId] = useState<number>(); 
    
    const [editEventOpened, { open: openEditEvent, close: closeEditEvent }] = useDisclosure(false);
    const [createShiftsOpened, { open: openCreateShifts, close: closeCreateShifts }] = useDisclosure(false);
    const [deleteConfirmOpened, { open: openDeleteConfirm, close: closeDeleteConfirm }] = useDisclosure(false);
    const [cloneOpened, { open: openClone, close: closeClone }] = useDisclosure(false);

    const deleteEvent = useDeleteEvent();
    const navigate = useNavigate();

    const hasSelectedEvent = eventId != undefined;
    const event = useEvent(eventId as number);
    const { data: shifts } = useEventShifts(eventId as number);
    
    const handleEventClick = (id: number) => setEventId(id);

    const invalidateGetEventQueries = () => {
        queryClient.invalidateQueries({
            queryKey: ["events"]
        })
        queryClient.invalidateQueries({
            queryKey: ["event", eventId]
        })
        queryClient.invalidateQueries({
            queryKey: ["event", "shifts", eventId]
        })
    }

    const handleCreateClick = () => navigate("/events/new");

    const handleEditClick = () => openEditEvent();

    const handleCreateShiftsClick = () => openCreateShifts();

    const handleDeleteClick = () => openDeleteConfirm();

    const confirmDelete = () => {
        if (eventId) {
            deleteEvent.mutate(eventId, {
                onSuccess: () => {
                    setEventId(undefined); 
                    invalidateGetEventQueries();
                    closeDeleteConfirm();
                }
            });
        }
    };

    const cancelDelete = () => {
        closeDeleteConfirm();
    };

    const handleEditEventSuccess = () => {
        closeEditEvent();
        invalidateGetEventQueries();
    }

    const handleCreateShiftsSuccess = () => {
        closeCreateShifts();
        invalidateGetEventQueries();
    }

    const handleCloneEventSuccess = () => {
        closeClone();
        invalidateGetEventQueries();
    }

    const assignedShifts = shifts?.filter(shift => shift.userName) || [];
    const unassignedShifts = shifts?.filter(shift => !shift.userName) || [];

    return (    
        <DefaultPageLayout title="Arrangementer">
            <Group grow preventGrowOverflow={false} justify="space-between" align="stretch" wrap="wrap"> 
                <Card withBorder w="70vw">
                    <EventsCalendar onEventClick={handleEventClick} headerComponent={
                        <ProtectedRoute allowed={Priviledge.SuperUser}>
                            <Group >
                                <Button onClick={handleCreateClick}>Legg til arrangement</Button> 
                                <Button
                                    onClick={() => {
                                        openClone();
                                    }}
                                    disabled={!hasSelectedEvent}
                                >
                                    Kopier eksisterende arrangement
                                </Button>
                            </Group>
                        </ProtectedRoute> 
                    } />
                </Card>
                <Card w="300" withBorder >
                    {hasSelectedEvent 
                        ? 
                            <Stack h="100%" justify="space-between">
                                <Stack>
                                    <ProtectedRoute allowed={Priviledge.ShiftLeader}>
                                        <>    
                                            <Flex align="center" justify="flex-end" gap="md">
                                                <Button size="xs" variant="light" onClick={handleCreateShiftsClick}>Legg til skift</Button>
                                                <Button size="xs" variant="light" onClick={handleEditClick}>Rediger arrangement</Button>
                                                <IconDeleteButton onClick={handleDeleteClick} />
                                            </Flex>
                                            
                                            <Modal miw="300" opened={editEventOpened} onClose={closeEditEvent} title="Rediger arrangement" size="auto">
                                                <EditEventForm eventId={eventId} onSuccess={handleEditEventSuccess} />
                                            </Modal>
                                            
                                            <Modal miw="300" opened={createShiftsOpened} onClose={closeCreateShifts} title="Legg til skift" size="auto">
                                                <CreateEventShiftsForm 
                                                    eventId={eventId} 
                                                    initialFromDate={event.data ? event.data.fromDate : new Date()} 
                                                    initialToDate={event.data ? event.data.toDate : new Date()} 
                                                    onSuccess={handleCreateShiftsSuccess} 
                                                />
                                            </Modal>

                                            <Modal opened={deleteConfirmOpened} onClose={cancelDelete} title="Bekreft sletting" size="lg">
                                                <Stack>
                                                    <Text>
                                                        Er du sikker på at du vil slette dette arrangementet?
                                                    </Text>
                                                    
                                                    {event.data && (
                                                        <Paper withBorder p="md" bg="gray.0">
                                                            <Text fw={500} mb="xs">{event.data.name}</Text>
                                                            <Text size="sm" c="dimmed">
                                                                 {toTimeIntervalString(event.data.fromDate, event.data.toDate)}
                                                            </Text>
                                                        </Paper>
                                                    )}

                                                    {shifts && shifts.length > 0 && (
                                                        <Alert color="yellow">
                                                            <Text fw={500} mb="xs">
                                                                Dette arrangementet har {shifts.length} vakter:
                                                            </Text>
                                                            
                                                            {assignedShifts.length > 0 && (
                                                                <>
                                                                    <Text size="sm" fw={500} mb="xs">
                                                                         Påmeldte vakter ({assignedShifts.length}):
                                                                    </Text>
                                                                    {assignedShifts.map((shift) => (
                                                                        <Text key={shift.id} size="sm" mb="xs" pl="md">
                                                                            • <Text span fw={500}>{shift.userName}</Text> - {shift.roleName} 
                                                                            <Text span c="dimmed"> ({toTimeIntervalString(shift.fromDate, shift.toDate)})</Text>
                                                                        </Text>
                                                                    ))}
                                                                </>
                                                            )}
                                                            
                                                            {unassignedShifts.length > 0 && (
                                                                <>
                                                                    <Text size="sm" fw={500} mb="xs" mt={assignedShifts.length > 0 ? "md" : 0}>
                                                                        📋 Ledige vakter ({unassignedShifts.length}):
                                                                    </Text>
                                                                    {unassignedShifts.map((shift) => (
                                                                        <Text key={shift.id} size="sm" mb="xs" pl="md">
                                                                            • {shift.roleName}
                                                                            <Text span c="dimmed"> ({toTimeIntervalString(shift.fromDate, shift.toDate)})</Text>
                                                                        </Text>
                                                                    ))}
                                                                </>
                                                            )}
                                                            
                                                            <Text size="sm" mt="md" c="red" fw={500}>
                                                                Alle vakter vil bli slettet permanent.
                                                            </Text>
                                                        </Alert>
                                                    )}

                                                    <Group justify="flex-end">
                                                        <Button variant="default" onClick={cancelDelete}>
                                                            Avbryt
                                                        </Button>
                                                        <Button color="red" onClick={confirmDelete} loading={deleteEvent.isPending}>
                                                            Slett arrangement
                                                        </Button>
                                                    </Group>
                                                </Stack>
                                            </Modal>
                                        </>
                                    </ProtectedRoute>
                                <Divider/>
                                <EventInfoComponent eventId={eventId} />
                                
                                </Stack>
                            </Stack>
                        : <Text c="dimmed">Velg et arrangement i kalenderen</Text>
                    }
                </Card>
            </Group>
            
            <Modal miw="300" opened={cloneOpened} onClose={closeClone} title="Kopier eksisterende arrangement" size="auto">
                {hasSelectedEvent ? (
                    <CloneEventForm eventId={eventId!} onSuccess={handleCloneEventSuccess} />
                ) : (
                    <Text>Vennligst velg et arrangement å kopiere.</Text>
                )}
            </Modal>
        </DefaultPageLayout>
    );
}
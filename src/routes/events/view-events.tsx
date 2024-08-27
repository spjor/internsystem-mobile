import { Button, Card, Divider, Flex, Group, Modal, Stack, Text } from "@mantine/core";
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
import EventSignUpForm from "src/features/events/components/event-signup-form";

export default function ViewEvents() {
    const [eventId, setEventId] = useState<number>(); 
    
    const [editEventOpened, { open: openEditEvent, close: closeEditEvent }] = useDisclosure(false);
    const [createShiftsOpened, { open: openCreateShifts, close: closeCreateShifts }] = useDisclosure(false);
    const [signUpOpened, { open: openSignUp, close: closeSignUp }] = useDisclosure(false);

    const event = useEvent(eventId ? eventId : -1);
    const deleteEvent = useDeleteEvent();

    const navigate = useNavigate();
    
    const handleEventClick = (id: number) => setEventId(id);

    const invalidateGetEventQueries = () => {
        queryClient.invalidateQueries({
            queryKey: ["events"]
        })
        queryClient.invalidateQueries({
            queryKey: [event, eventId]
        })
        queryClient.invalidateQueries({
            queryKey: ["event", "shifts", eventId]
        })
    }

    const handleCreateClick = () => navigate("/events/new");

    const handleEditClick = () => openEditEvent();

    const handleCreateShiftsClick = () => openCreateShifts();

    const handleDeleteClick = () => eventId && deleteEvent.mutate(eventId, {
        onSuccess: () => invalidateGetEventQueries
    });

    const handleSignUpClick = () => openSignUp();

    const handleEditEventSuccess = () => {
        closeEditEvent();
        invalidateGetEventQueries();
    }

    const handleCreateShiftsSuccess = () => {
        closeCreateShifts();
        invalidateGetEventQueries();

    }

    const handleSignUpSuccess = () => {
        closeSignUp();
        invalidateGetEventQueries();
    }

    const hasSelectedEvent = eventId != undefined;

    return (    
        <DefaultPageLayout title="Arrangementer">
            <Group grow preventGrowOverflow={false} justify="space-between" align="stretch" wrap="wrap"> 
                <Card withBorder w="70vw">
                    <EventsCalendar onEventClick={handleEventClick} headerComponent={
                        <ProtectedRoute allowed={Priviledge.SuperUser}>
                            <Group >
                                <Button onClick={handleCreateClick}>Legg til arrangement</Button> 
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
                                                <IconDeleteButton onClick={handleDeleteClick} ></IconDeleteButton>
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
                                        </>
                                    </ProtectedRoute>
                                <Divider/>
                                <EventInfoComponent eventId={eventId} />
                                
                                </Stack>
                                <Card.Section>
                                    <Modal miw="300" opened={signUpOpened} onClose={closeSignUp} title="Meld på vakt" size="auto">
                                        <EventSignUpForm
                                            eventId={eventId} 
                                            onSuccess={handleSignUpSuccess} 
                                        />
                                    </Modal>
                                    <Button fullWidth onClick={handleSignUpClick}>
                                        Bli med!
                                    </Button>
                                </Card.Section>   
                               
                               
                                                            
                            </Stack>
                        : <Text c="dimmed">Velg et arrangement i kalenderen</Text>
                    }
                </Card>
            </Group>
            
        </DefaultPageLayout>
    );
}

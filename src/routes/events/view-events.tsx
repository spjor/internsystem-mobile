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

export default function ViewEvents() {
    const [eventId, setEventId] = useState<number>(); 
    
    const [editEventOpened, { open: openEditEvent, close: closeEditEvent }] = useDisclosure(false);

    const deleteEvent = useDeleteEvent();

    const navigate = useNavigate();
    
    const handleEventClick = (id: number) => setEventId(id);

    const handleCreateClick = () => navigate("/events/new");

    const handleEditClick = () => openEditEvent();

    const handleDeleteClick = () => eventId && deleteEvent.mutate(eventId, {
    onSuccess: () => {
        queryClient.invalidateQueries({
            queryKey: ["events"]
        })
        queryClient.invalidateQueries({
            queryKey: ["event", eventId]
        })
    }
    });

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
                                                <Button size="xs" variant="light" onClick={handleEditClick}>Rediger arrangement</Button>
                                                <IconDeleteButton onClick={handleDeleteClick} ></IconDeleteButton>
                                            </Flex>
                                            <Modal miw="300" opened={editEventOpened} onClose={closeEditEvent} title="Rediger arrangement" size="auto">
                                                <EditEventForm eventId={eventId} onSuccess={closeEditEvent} />
                                            </Modal>
                                        </>
                                    </ProtectedRoute>
                                <Divider/>
                                <EventInfoComponent eventId={eventId} />
                                
                                </Stack>
                                <Card.Section>
                                    <Button fullWidth>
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

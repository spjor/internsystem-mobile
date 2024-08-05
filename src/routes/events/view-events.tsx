import { Button, Card, Divider, Flex, Group, Modal, Text } from "@mantine/core";
import { useState } from "react";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import EventInfo from "src/features/events/components/event-info";
import EventsCalendar from "src/features/events/components/events-calendar"
import ProtectedRoute from "../protected-route";
import Priviledge from "src/types/priviledge";
import { useNavigate } from "react-router-dom";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import { useDisclosure } from "@mantine/hooks";
import EditEventForm from "src/features/events/components/edit-event-form";

export default function ViewEvents() {
    const [eventId, setEventId] = useState<number>(); 
    const [editEventOpened, { open: openEditEvent, close: closeEditEvent }] = useDisclosure(false);
 
    const navigate = useNavigate();
    
    const handleEventClick = (id: number) => setEventId(id);

    const handleCreateClick = () => navigate("/events/new");

    const handleEditClick = () => openEditEvent();

    const handleDeleteClick = () => {}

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
                            <>
                                <EventInfo eventId={eventId} />
                                <Divider my="sm"></Divider> 
                                <ProtectedRoute allowed={Priviledge.ShiftLeader}>
                                    <>    
                                        <Flex align="center" gap="md">
                                            <Button size="xs" fullWidth onClick={handleEditClick}>Rediger arrangement</Button>
                                            <IconDeleteButton onClick={handleDeleteClick} ></IconDeleteButton>
                                        </Flex>
                                        <Modal  opened={editEventOpened} onClose={closeEditEvent} title="Rediger arrangement" miw={300} size="auto">
                                            <EditEventForm eventId={eventId} onSuccess={closeEditEvent} />
                                        </Modal>
                                    </>
                                </ProtectedRoute>
                                
                            </>
                        : <Text c="dimmed">Velg et arrangement i kalenderen</Text>
                    }
                </Card>
            </Group>
            
        </DefaultPageLayout>
    );
}

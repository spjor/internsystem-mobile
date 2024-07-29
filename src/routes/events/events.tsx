import { Card, Flex, Group } from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import IconAddButton from "src/components/buttons/IconAddButton";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import EventDetails from "src/features/events/components/event-details";
import EventSignUpForm from "src/features/events/components/event-signup-form";
import EventsCalendar from "src/features/events/components/events-calendar"

export default function Events() {
    const navigate = useNavigate();
    const [eventId, setEventId] = useState(-1); 

    const navigateToCreateEvent = () => navigate("new");
    
    const onEventClick = (id: number) => {
        setEventId(id);
    }

    return (    
        <DefaultPageLayout title="Arrangementer">
            <Flex justify="space-around">
                <EventsCalendar onEventClick={onEventClick} rightHeaderComponent={<IconAddButton onClick={navigateToCreateEvent} />} />
                
                {eventId != -1 ? 
                    <Card miw={400} ml="md" withBorder radius="md">
                        <EventDetails eventId={eventId}/> 
                    </Card>
                : <></>}
                
            </Flex>
        </DefaultPageLayout>
    );
}

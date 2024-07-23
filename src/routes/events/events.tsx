import { Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import IconAddButton from "src/components/buttons/IconAddButton";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import EventSignUpForm from "src/features/events/components/event-signup-form";
import EventsCalendar from "src/features/events/components/events-calendar"

export default function Events() {
    const navigate = useNavigate();
    const [eventId, setEventId] = useState(-1); 
    const [openedEvent, { open: openEvent, close: closeEvent }] = useDisclosure(false); 

    const navigateToCreateEvent = () => navigate("new");
    
    const onEventClick = (id: number) => {
        setEventId(id);
        openEvent();
    }

    return (
        <>     
            <Modal title="Om arrangement" opened={openedEvent} onClose={closeEvent}>
                <EventSignUpForm eventId={eventId} onSuccess={closeEvent} />            
            </Modal>
           <DefaultPageLayout title="Arrangementer">
                <EventsCalendar onEventClick={onEventClick} rightHeaderComponent={<IconAddButton onClick={navigateToCreateEvent} />} />
            </DefaultPageLayout>

        </>
    );
}

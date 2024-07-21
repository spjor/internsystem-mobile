import { Paper, Title } from "@mantine/core";
import { Navigate, useParams } from "react-router-dom";
import EventCard from "src/features/events/components/event-card";

export default function EventDetails() {
    const { id } = useParams();

    if(!id) {
        return <Navigate to="/events" />;
    }
    
    return (
        <>
            <Title order={2} ta="center" mt="md" mb={10}>
                Arrangement
            </Title>

            <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                <EventCard id={Number.parseInt(id)}></EventCard>
            </Paper>  
        </>
    );
}
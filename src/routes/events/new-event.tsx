import { Container, Paper, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import CreateEventForm from "src/features/events/components/create-event-form";

export default function NewEvent() {
    const navigate = useNavigate();
    
    const navigateToEvent = (id: number) => navigate(`/events/${id}`);

    return (
        <>
            <Title order={2} ta="center" mt="md" mb={10}>
                Legg til arrangement
            </Title>

            <Container size={420} my={40}>
                <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                    <CreateEventForm onSuccess={navigateToEvent} />
                </Paper>  
            </Container>
        </>
    );
}
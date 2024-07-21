import { Button, Flex, Paper, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import EventsCalendar from "src/features/events/components/events-calendar"

export default function Events() {
    const navigate = useNavigate();
    
    const navigateToCreateEvent = () => navigate("new");
    
    return (
        <>     
            <Title order={2} ta="center" mt="md" mb={10}>
                Arrangementer
            </Title>

            <Paper withBorder shadow="md" p={15} px={30} mb={30} radius="md" >  
                <Flex direction="row">
                    <Button ta="center" onClick={navigateToCreateEvent}>
                        Legg til arrangement
                    </Button>
                </Flex>
            </Paper>

            <Paper withBorder shadow="md" p={30} mt={20} radius="md" >
                <EventsCalendar />
            </Paper>

        </>
    );
}

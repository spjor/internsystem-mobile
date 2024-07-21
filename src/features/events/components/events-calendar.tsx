import { ActionIcon, Card, Center, Flex, Grid, Title, Text, SimpleGrid, Stack, Button } from "@mantine/core";
import useEvents from "../hooks/use-events";
import Event from "src/types/event"
import dayjs from "dayjs";
import { useState } from "react";
import { IconArrowBadgeLeft, IconArrowBadgeRight } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { toTimeIntervalString } from "src/util/date-format";

interface EventsCalendarEventProps {
    id: number,
    name: string,
    fromDate: Date,
    toDate: Date
    onClick: () => void
}

function EventsCalendarEvent({ name, fromDate, toDate, onClick }: EventsCalendarEventProps) {
    const time = toTimeIntervalString(fromDate, toDate);

    return (
        <Button justify="space-between" rightSection={time} variant="light" onClick={onClick}>
            {name}
        </Button>
    )
}

interface EventsCalendarDayProps {
    date: number,
    events: Event[],
    onEventClick: (id: number) => void
}
 
function EventsCalendarDay({ date, events, onEventClick }: EventsCalendarDayProps) {
    const items = events.map((e) => <EventsCalendarEvent onClick={() => onEventClick(e.id)} {...e} />)

    return (
        <Card>
            <Text fw={500} size="sm" >
                {date}
            </Text>
            <Card.Section>
                <Stack h="80">
                    {items}
                </Stack>
                
            </Card.Section>
        </Card>

    );
}

interface EventsCalendar {
    onEventClick: (id: number) => void
}

export default function EventsCalendar() {
    const [date, setDate] = useState(new Date());
    const { data } = useEvents();

    const navigate = useNavigate();
    
    const days = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];
    const months = ['Januar', 'Februar', 'Mars', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November'];
    const monthYear = `${months[date.getMonth()]} ${date.getFullYear()}`;

    const calendarDays = [] as EventsCalendarDayProps[];

    for(let i = 0; i < dayjs(date).daysInMonth(); i++) {
        calendarDays[i] = { 
            date: i + 1, 
            events: [] as Event[],
            onEventClick: (id) => navigate(`/${id}`)
        }
    }

    data?.forEach((e) => {
        if(e.fromDate.getMonth() === date.getMonth()) {
            calendarDays[e.fromDate.getDate() - 1].events.push(e);
        }
    }); 

    const changeMonth = (month: number) => setDate(new Date(date.getFullYear(), month, date.getDate()));

    const nextMonth = () => changeMonth(date.getMonth() === 11 ? 0 : date.getMonth() + 1);

    const previousMonth = () => changeMonth(date.getMonth() === 0 ? 11 : date.getMonth() - 1);
    
    return (
        
        <div>
            <Center>
            <Flex direction="row" justify="space around">
                <ActionIcon size="lg" color="black" variant="subtle" onClick={(previousMonth)}>
                    <IconArrowBadgeLeft />
                </ActionIcon>
                <Title order={4}>{monthYear}</Title>
                <ActionIcon size="lg" color="black" variant="subtle" onClick={nextMonth}>
                    <IconArrowBadgeRight />
                </ActionIcon>
            </Flex>
            </Center>
            <Grid columns={7}>
                {days.map((day) => (
                    <Grid.Col span={1}>
                        <Center>
                            {day}
                        </Center>
                    </Grid.Col>
                ))}
            </Grid>
            <SimpleGrid spacing="xs" cols={7}>
                {calendarDays.map((dayProps) => (

                        <EventsCalendarDay {...dayProps} />
                ))}
            </SimpleGrid>
        </div>
    );
}
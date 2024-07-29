import { ActionIcon, Card, Center, Flex, Grid, Title, Text, SimpleGrid, Stack, Button, AspectRatio, Paper, Loader } from "@mantine/core";
import useEvents from "../hooks/use-events";
import Event from "src/types/event"
import dayjs from "dayjs";
import React, { useState } from "react";
import { IconArrowBadgeLeftFilled, IconArrowBadgeRightFilled } from "@tabler/icons-react";
import { toTimeIntervalString } from "src/util/date-format";

interface EventsCalendarEventProps {
    id: number,
    name: string,
    fromDate: Date,
    toDate: Date
    onClick: () => void
}

export function EventsCalendarEvent({ name, fromDate, toDate, onClick }: EventsCalendarEventProps) {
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
    onEventClick: (id: number) => void,
}
 
function EventsCalendarDay({ date, events, onEventClick }: EventsCalendarDayProps) {
    const items = events.map((e) => <EventsCalendarEvent key={e.id} onClick={() => onEventClick(e.id)} {...e} />)

    return (
        <Card withBorder>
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

interface EventsCalendarProps {
    leftHeaderComponent?: React.ReactElement,
    rightHeaderComponent?: React.ReactElement,
    onEventClick: (id: number) => void
}

export default function EventsCalendar({ onEventClick, leftHeaderComponent, rightHeaderComponent }: EventsCalendarProps) {
    const [date, setDate] = useState(dayjs());
    const { data, isLoading, isError, error } = useEvents();

    if(isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if(isError) {
        return <p>Unexpected error: {error.message}</p>
    }

    const createOffset = (columns: number) => {
        const offset = [] as React.ReactElement[];

        for(let i = 0; i < columns; i++) {
            offset.push(<div />);
        }

        return offset;
    }

    const createDaysProps = () => {
        const calendarDays = [] as EventsCalendarDayProps[];

        for(let i = 0; i < date.daysInMonth(); i++) {
            calendarDays[i] = { 
                date: i + 1, 
                events: [] as Event[],
                onEventClick: onEventClick
            }
        }
    
        data?.forEach((event) => {
            try {
                if(event.fromDate.getMonth() === date.month() && event.fromDate.getFullYear() === date.year()) {
                    calendarDays[event.fromDate.getDate() - 1].events.push(event);
                }
            } catch(error) {
                console.log(error);
            }
      
        }); 

        return calendarDays;
    }

    const nextMonth = () => setDate(date.add(1, 'month'));

    const previousMonth = () => setDate(date.subtract(1, 'month'));

    const months = ['Januar', 'Februar', 'Mars', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Desember'];
    const calendarMonth = `${months[date.month()]} ${date.year()}`;
    const daysOfTheWeek = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];
    const monthStartOffset = createOffset(date.startOf('month').day() - 1);
    const calendarDays = createDaysProps();
    
    return (
        <Paper withBorder radius="md">
            <Flex direction="row" justify="space-between" align="center" my="sm" mx="lg">
                <AspectRatio w="lg">
                    {leftHeaderComponent ? leftHeaderComponent : <div />}
                </AspectRatio>

                <Flex direction="row" justify="center" align="center" >
                    <ActionIcon size="lg" h={60} variant="subtle" color="gray" onClick={(previousMonth)}>
                        <IconArrowBadgeLeftFilled />
                    </ActionIcon>

                    <Flex w={180} justify="center">
                    <Title order={4} px="md">
                        {calendarMonth}
                    </Title>
                    </Flex>
                    <ActionIcon size="lg" h={60} variant="subtle" color="gray" onClick={nextMonth}>
                        <IconArrowBadgeRightFilled />
                    </ActionIcon>
                </Flex>

                <AspectRatio ratio={1} w="lg">
                    {rightHeaderComponent ? rightHeaderComponent : <div />}
                </AspectRatio>
            </Flex>

            <Grid columns={7}>
                {daysOfTheWeek.map((day) => (
                    <Grid.Col key={day} span={1}>
                        <Center>
                            <Text >
                                {day}
                            </Text>
                        </Center>
                    </Grid.Col>
                ))}
            </Grid>

            <SimpleGrid spacing="0" cols={7}>
                {monthStartOffset}
                {calendarDays.map((dayProps) => (
                        <EventsCalendarDay key={dayProps.date} {...dayProps} />
                ))}
            </SimpleGrid>
        </Paper>
    );
}
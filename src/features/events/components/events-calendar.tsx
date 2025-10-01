import { ActionIcon, Card, Center, Grid, Title, Text, Button, Loader, Group, ScrollArea, Stack } from "@mantine/core";
import useEvents from "../hooks/use-events";
import Event from "src/types/event"
import dayjs from "dayjs";
import React, { useState } from "react";
import { IconArrowBadgeLeftFilled, IconArrowBadgeRightFilled } from "@tabler/icons-react";
import { toTimeIntervalString } from "src/util/date-format";
import useAuth from "src/hooks/use-auth";  
import Priviledge from "src/types/priviledge";  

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
        <Button 
            variant="light" 
            fullWidth
            size="xs"
            m="2"
            justify="space-between"
            leftSection={name}
            rightSection={time}
            onClick={onClick}
        >
           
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
        <Card withBorder p="xs" miw="100">
             <Text fw={500} size="xs">
                {date}
            </Text >
            <Card.Section >
                <ScrollArea h="80" type="auto" scrollbars="y" >
                    <Button.Group orientation="vertical">
                        {items}
                    </Button.Group>
                </ScrollArea>
            </Card.Section>
        </Card>
    );
}

interface EventsCalendarProps {
    headerComponent?: React.ReactElement,
    onEventClick: (id: number) => void
    width?: string | number
}

export default function EventsCalendar({ onEventClick, headerComponent, width = "100%" }: EventsCalendarProps) {
    const [date, setDate] = useState(dayjs());
    const { data, isLoading, isError, error } = useEvents();
    const { getPriviledge } = useAuth();  
    
    const getFilteredEvents = () => {
        if (!data) return [];
        
        const isOrdinaryUser = getPriviledge() < Priviledge.ShiftLeader;
        
        if (isOrdinaryUser) {
            return data.filter(event => {
                const hiddenEventTypeIds = [3,4];
                if (event.eventType && hiddenEventTypeIds.includes(event.eventType)) {
                    return false;
                }
                
                if (event.eventType === 1) {
                    return false;
                }
                
                return true;
            });
        }
        
        return data;
    };

    if(isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if(isError) {
        return <p>Unexpected error: {error.message}</p>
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
    
        const filteredEvents = getFilteredEvents();
        
        filteredEvents?.forEach((event) => {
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
    const monthStartOffset = date.startOf('month').day() - 1;
    const calendarDays = createDaysProps();
    
   
    return (
        <Stack w={width}>
            <Group align="center" justify="space-between">
                <Group >  
                    <ActionIcon size="lg" variant="subtle" color="gray" onClick={(previousMonth)}>
                        <IconArrowBadgeLeftFilled />
                    </ActionIcon>
                    <Title order={4} w="169" ta="center" >
                        {calendarMonth}
                    </Title>
                    <ActionIcon size="lg" variant="subtle" color="gray" onClick={nextMonth}>
                        <IconArrowBadgeRightFilled />
                    </ActionIcon>
                    {headerComponent}
                </Group>
               
                    
                    
            </Group>
        
            <Grid columns={7} gutter={0} align="stretch">
                {daysOfTheWeek.map((day) => (
                    <Grid.Col key={day} span={1}>
                        <Text mx="xs" fw="500" ta="center" truncate="end">
                            {day}
                        </Text>
                    </Grid.Col>
                ))}

                <Grid.Col span={monthStartOffset} />
                {calendarDays.map((dayProps) => ( 
                    <Grid.Col span={1} key={dayProps.date}>
                         <EventsCalendarDay {...dayProps} />    
                    </Grid.Col>
                ))}
            </Grid>
        </Stack>
    );
}
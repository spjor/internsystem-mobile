import { ActionIcon, Flex, FlexProps, SegmentedControl, Select, SimpleGrid, Text, Title } from "@mantine/core";
import { IconArrowBadgeLeftFilled, IconArrowBadgeRightFilled } from "@tabler/icons-react";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";

const MONTHS = ['Januar', 'Februar', 'Mars', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Desember'];
const DAYS_OF_THE_WEEK = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

export type CalendarView = 'month' | 'week';

export function isCalendarView(value: string | null): value is CalendarView {
    return value == 'month' || value == 'week';
}

export type Day = {
    date: number,
    month: number,
    year: number,
    isCurrentMonth: boolean,
    isToday: boolean,
}

export interface CalendarCellProps {
    day: Day,
    view: CalendarView
}

function CalendarCell({ day }: CalendarCellProps) {
    return <Text>{day.date}</Text>;
}

interface CalendarProps {
    renderCell?: (props: CalendarCellProps) => React.ReactElement
    onChange?: (start: Date, end: Date, view: CalendarView) => void
}

export default function Calendar({ renderCell = CalendarCell, onChange = () => {} }: CalendarProps) {
    const [currentDate, setCurrentDate] = useState(dayjs());
    const [view, setView] = useState<CalendarView>('month');

    const getStart = () => {
        switch(view) {
            case 'month':
                return currentDate.startOf('month').startOf('week');
            case 'week':
                return currentDate.startOf(view);
        }
    }

    const getEnd = () => {
        switch(view) {
            case 'month':
                return currentDate.endOf('month').endOf('week');
            case 'week':
                return currentDate.endOf(view);
        }
    }

    const formatDay = (date: Dayjs) => {
        return {
            date: date.date(),
            month: date.month(),
            year: date.year(),
            isCurrentMonth: date.month() == currentDate.month(),
            isToday: date.isSame(dayjs(), 'day')
        }
    }

    const getDays = () => {
        const days = [] as Day[];

        let current = getStart();
    
        while(!current.isAfter(end)) {
            days.push(formatDay(current));
            current = current.add(1, 'day');
        }

        return days;
    }

    const start = getStart();
    const end = getEnd();
    const days = getDays();

    const handleChange = () => {
        onChange(start.toDate(), end.toDate(), view);
    }

    const handlePreviousClick = () => {
        setCurrentDate(currentDate.subtract(1, view));
        handleChange();
    }

    const handleNextClick = () => {
        setCurrentDate(currentDate.add(1, view));
        handleChange();
    }
    
    const handleViewChange = (value: string | null) => {
        if(!isCalendarView(value)) {
            return;
        }

        setView(value);
        handleChange();
    }

    const renderHeader = () => {
        const month = `${MONTHS[currentDate.month()].toUpperCase()} ${currentDate.year()}`;

        return (
            <Flex direction="row" justify="space-between" px="lg">
                <Flex justify="space-around" align="center">
                    <ActionIcon size="lg" variant="subtle" onClick={handlePreviousClick}>
                        <IconArrowBadgeLeftFilled />
                    </ActionIcon>
                    <Title w={380} order={4} px="md">
                        {month}
                    </Title>
                    <ActionIcon size="lg" variant="subtle" onClick={handleNextClick}>
                        <IconArrowBadgeRightFilled />
                    </ActionIcon>
                </Flex>
                
                <Select
                    value={view}
                    onChange={handleViewChange}
                    data={[
                        { label: 'Måned', value: 'month'},
                        { label: 'Uke', value: 'week'}
                    ]} 
                />
            </Flex>
        );
    }

    const renderMonthView = () => {
        const headers = DAYS_OF_THE_WEEK.map((day) => <Text>{day}</Text>)
        const cells = days.map((day) => renderCell({ day: day, view: view}));

        return (
            <>
                <Flex direction='row' justify='space-around'>
                    {headers}
                </Flex>
                <SimpleGrid cols={7} spacing={1} verticalSpacing={1}>
                    {cells}
                </SimpleGrid>
            </>
        )
    }

    const renderWeekView = () => {  
        const headers = DAYS_OF_THE_WEEK.map((day, index) => (
            <Flex direction='column'>
                <Text>{day}</Text>
                <Text>{start.add(index, 'day').date()}</Text>
            </Flex>
        ));
        const cells = days.map((day) => renderCell({ day: day, view: view}));

        return (
            <>
                <Flex direction='row' justify='space-around'>
                    {headers}
                </Flex>
                <SimpleGrid cols={7} spacing={1} verticalSpacing={1}>
                    {cells}
                </SimpleGrid>
            </>
        )
    }

    const renderView = () => {
        switch(view) {
            case 'month':
                return renderMonthView();
            case 'week':
                return renderWeekView();
        }
    }

    return (
        <Flex direction="column">
            {renderHeader()}
            {renderView()}
        </Flex>
    );
}
import { ActionIcon, Flex, Text, Title, SimpleGrid } from "@mantine/core";
import { IconArrowBadgeLeftFilled, IconArrowBadgeRightFilled } from "@tabler/icons-react";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";

const MONTHS = ['Januar', 'Februar', 'Mars', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Desember'];
const DAYS_OF_THE_WEEK = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

export type Day = {
    date: number,
    month: number,
    year: number,
    isCurrentMonth: boolean,
    isToday: boolean,
}

export interface CalendarCellProps {
    day: Day
}

function CalendarCell({ day }: CalendarCellProps) {
    return <Text>{day.date}</Text>;
}

interface CalendarProps {
    renderCell?: (props: CalendarCellProps) => React.ReactElement
    onChange?: (start: Date, end: Date) => void
}

export default function Calendar({ renderCell = CalendarCell, onChange = () => {} }: CalendarProps) {
    const [currentDate, setCurrentDate] = useState(dayjs());

    const getStart = () => {
        return currentDate.startOf('month').startOf('week');
    }

    const getEnd = () => {
        return currentDate.endOf('month').endOf('week');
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
        onChange(start.toDate(), end.toDate());
    }

    const handlePreviousClick = () => {
        setCurrentDate(currentDate.subtract(1, 'month'));
        handleChange();
    }

    const handleNextClick = () => {
        setCurrentDate(currentDate.add(1, 'month'));
        handleChange();
    }

    const renderHeader = () => {
        const month = `${MONTHS[currentDate.month()].toUpperCase()} ${currentDate.year()}`;

        return (
            <Flex direction="row" justify="center" px="lg">
                <Flex justify="space-around" align="center">
                    <ActionIcon size="lg" variant="subtle" onClick={handlePreviousClick}>
                        <IconArrowBadgeLeftFilled />
                    </ActionIcon>
                    <Title w={380} order={4} px="md" ta="center">
                        {month}
                    </Title>
                    <ActionIcon size="lg" variant="subtle" onClick={handleNextClick}>
                        <IconArrowBadgeRightFilled />
                    </ActionIcon>
                </Flex>
            </Flex>
        );
    }

    const renderMonthView = () => {
        const headers = DAYS_OF_THE_WEEK.map((day, index) => <Text key={index}>{day}</Text>)
        const cells = days.map((day, index) => (
            <div key={index}>
                {renderCell({ day: day })}
            </div>
        ));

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

    return (
        <Flex direction="column">
            {renderHeader()}
            {renderMonthView()}
        </Flex>
    );
}
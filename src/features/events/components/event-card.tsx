import { Flex, Text, Title } from "@mantine/core";
import useEvent from "../hooks/use-event";
import { toTimeIntervalString } from "src/util/date-format";

interface EventCardProps {
    id: number
}

export default function EventCard({ id }: EventCardProps) { 
    const { data } = useEvent(id);

    return (
        <Flex direction="column">
            <Title order={3}>
                {data ? data.name : "?"}
            </Title>
            <Text>Beskrivelse: {data?.description}</Text>
            <Text>Type: {data?.type}</Text>
            <Text>Dato: {`${data?.fromDate.getDate()}/${data?.fromDate.getMonth()}/${data?.fromDate.getFullYear()}`}</Text>
            <Text>Tidspunkt: {data ? toTimeIntervalString(data.fromDate, data.toDate) : "?"}</Text>
        </Flex>
    );
}
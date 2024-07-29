import { ActionIcon, Button, Flex, Group, Loader, Stack, Text, Title } from "@mantine/core";
import useEvent from "../hooks/use-event";
import Restricted from "src/components/restricted";
import Priviledge from "src/types/priviledge";
import { IconTrash } from "@tabler/icons-react";
import { toDateString, toTimeString } from "src/util/date-format";
import { useEffect } from "react";

interface EventDetailsProps {
    eventId: number
}
 
export default function EventDetails({ eventId }: EventDetailsProps) {
    const { data, isLoading, isError, error } = useEvent(eventId);

    if(isLoading) {
        return <Loader />
    }

    if(isError) {
        <p>{error.message}</p>
    }

    if(!data) {
        return <p>?</p>;
    }

    return (
        <Stack gap="xs">
            <Flex direction="row" justify="space-between">
                <Title order={4}>{data.name}</Title>
            </Flex>
            <Text fw="400">Dato: {toDateString(data.fromDate)}</Text>
            <Text fw="400">Fra:  {toTimeString(data.fromDate)}</Text>
            <Text fw="400">Til:  {toTimeString(data.fromDate)}</Text>

            
        </Stack>
    );
}
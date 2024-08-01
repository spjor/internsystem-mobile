import { Flex, Loader, Space, Stack, Text, Title } from "@mantine/core";
import useEvent from "../hooks/use-event";
import { toDateString, toTimeString } from "src/util/date-format";
import React from "react";

interface EventInfoProps {
    eventId: number
    rightHeaderComponent?: React.ReactElement
}
 
export default function EventInfo({ eventId, rightHeaderComponent }: EventInfoProps) {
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
                {rightHeaderComponent}
            </Flex>
            <Text fw="400">{data.description}</Text>
            <Space />
            <Text fw="400">Dato: {toDateString(data.fromDate)}</Text>
            <Text fw="400">Fra:  {toTimeString(data.fromDate)}</Text>
            <Text fw="400">Til:  {toTimeString(data.fromDate)}</Text>
        </Stack>
    );
}
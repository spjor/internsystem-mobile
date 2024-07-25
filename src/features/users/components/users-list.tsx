import { Accordion, ActionIcon, Center, Loader, Stack, Text } from "@mantine/core";
import { IconDots } from '@tabler/icons-react';
import User from "src/types/user";
import useUsers from "../hooks/use-users";

interface UsersListItemProps extends User {

}

function UsersListItem({ name, phone, email, ssn, priviledge }: UsersListItemProps) {
    return (
        <Accordion.Item key={phone} value={phone}>
            <Center>
                <Accordion.Control> 
                    <Text>{name}</Text>
                </Accordion.Control>
                
                <ActionIcon size="lg" variant="subtle" color="gray">
                    <IconDots size="1rem" />
                </ActionIcon>
            </Center>
            <Accordion.Panel px="lg">
                <Stack gap="xs" px="lg">
                    <Text size="sm">Telefon:  {phone}</Text>
                    <Text size="sm">E-post:  {email}</Text>
                    <Text size="sm">Fødselsdag: {ssn}</Text>
                    <Text size="sm">Tilgang: {priviledge}</Text>
                </Stack>
            </Accordion.Panel>
        </Accordion.Item>
    );
}

export default function UsersList() {
    const { data, isLoading, isError, error } = useUsers();

    if(isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if(isError) {
        return <p>Unexpected error: {error.message}</p>
    }
    
    const items = data ? data.map((user) => <UsersListItem key={user.phone} {...user} />) : <p>ingen her om sommeren</p>;

    return (
        <Accordion chevronPosition="left" variant="contained" mx="auto" multiple>
            {items}
        </Accordion>
    )
}
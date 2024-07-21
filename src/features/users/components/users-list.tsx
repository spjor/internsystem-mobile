import { Accordion, ActionIcon, Center, Stack, Text } from "@mantine/core";
import { IconDots } from '@tabler/icons-react';
import User from "src/types/user";
import useUsers from "../hooks/use-users";

interface UsersListItemProps extends User {

}

function UsersListItem({ name, phone, email, SSN, priveledge }: UsersListItemProps) {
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
                    <Text size="sm">Fødselsdag: {SSN}</Text>
                    <Text size="sm">Tilgang: {priveledge}</Text>
                </Stack>
            </Accordion.Panel>
        </Accordion.Item>
    );
}

export default function UsersList() {
    const users = useUsers();

    const items = users.data ? users.data.map((user) => <UsersListItem {...user} />) : <p>ingen her om sommeren</p>;

    return (
        <Accordion chevronPosition="left" variant="contained" mx="auto" multiple>
            {items}
        </Accordion>
    )
}
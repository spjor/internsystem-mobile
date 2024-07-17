import { Accordion, ActionIcon, Center, Stack, Text } from "@mantine/core";
import { IconDots } from '@tabler/icons-react';
import Member from "src/types/member";

interface MembersListItemProps {
    name: string
    phone: string
    email: string
    roles: string[]
}

function MembersListItem({ name, phone, roles }: MembersListItemProps) {
    const rolesText = roles.reduce((previousText, currentRole) => {
        return `${previousText}, ${currentRole}`;
    })

    return (
        <Accordion.Item value={phone}>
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
                    <Text size="sm">Roller:  {rolesText}</Text>
                </Stack>
            </Accordion.Panel>
        </Accordion.Item>
    );
}

interface MembersListProps {
    members: Member[]
}

export default function MembersList({ members }: MembersListProps) {
    const items = members.map((member) => (
        <MembersListItem
            name={member.Name}
            phone={member.Phone}
            email={member.Email}
            roles={member.Roles.map((role) => role.Description)}
        />
    ));

    return (
        <Accordion chevronPosition="left" variant="contained" mx="auto" multiple>
            {items}
        </Accordion>
    )
}
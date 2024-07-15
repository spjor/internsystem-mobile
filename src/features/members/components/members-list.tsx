import { Accordion, ActionIcon, Badge, Center, Group, Stack, Text } from "@mantine/core";
import { IconDots } from '@tabler/icons-react';
import Member from "src/features/members/types/member";


interface MembersListItemProps {
    name: string
    phone: string
    email: string
    birthDate: string
    access: string
    roles: string
    points: number
}

function MembersListItem({ name, phone, email, birthDate, access, roles, points }: MembersListItemProps) {
    return (
        <Accordion.Item value={phone}>
            <Center>
                <Accordion.Control> 
                    <Group wrap="nowrap">
                        <div>
                            <Text>{name}</Text>
                            <Text size="sm" c="dimmed" fw={400}>{roles}</Text>
                            <Badge size="sm" >{points} poeng</Badge>
                        </div>
                    </Group>
                </Accordion.Control>
                
                <ActionIcon size="lg" variant="subtle" color="gray">
                    <IconDots size="1rem" />
                </ActionIcon>
            </Center>
            <Accordion.Panel px="lg">
                <Stack gap="xs" px="lg">
                    <Text size="sm">Telefon:  {phone}</Text>
                    <Text size="sm">E-post:  {email}</Text>
                    <Text size="sm">Fødselsdag:  {birthDate}</Text>
                    <Text size="sm">Tilgang:  {access}</Text>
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
            name={member.firstName + " " + member.lastName}
            phone={member.phone}
            email={member.email}
            birthDate={member.birthDate.toDateString()}
            access={member.access} 
            roles={member.roles.toString()}
            points={member.points}
        />
    ));

    return (
        <Accordion chevronPosition="left" variant="contained" mx="auto" multiple>
            {items}
        </Accordion>
    )
}
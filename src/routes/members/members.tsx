import { Button, Container, Paper, ScrollArea, Title } from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MembersList from "src/routes/members/components/members-list";
import useMembers from "src/routes/members/hooks/use-members";
import Member from "src/types/member";

export default function Members() {
    const navigate = useNavigate();
    const [members, setMembers] = useState([] as Member[])
    const { getMembers } = useMembers();

    getMembers().then((result) => setMembers(result)).catch((error) => console.log(error));

    return (
        <>
            <Container my={40}>
                <Paper withBorder shadow="md" p={30} mt={30} radius="md" >

                    <Title order={2} ta="center" mt="md" mb={10}>
                        Frivillige
                    </Title>

                    <Button onClick={() => navigate('/new')}>
                        Leg til frivillig
                    </Button>
                    <ScrollArea>
                        <MembersList members={members} />
                    </ScrollArea>
                    
                </Paper>
            </Container>
    
            <p>ingen her om sommeren</p>
        </>
    );
}

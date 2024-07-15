import { Container, Paper, ScrollArea, Title } from "@mantine/core";
import MembersList from "src/features/members/components/members-list";
import Member from "src/features/members/types/member";



export default function Members() {
    const members: Member[] = [
        {
            firstName: 'Jan',
            lastName: 'Banane',
            phone: "00000000",
            email: "jan.banane@hotmail.com",
            birthDate: new Date(0),
            access: 'Admin',
            roles: ['Teknisk ansvarlig', "Barpersonell kveld", "Barpersonell dag", "Lydtekniker", "Lystekniker"],
            points: 212
        }, {
            firstName: 'Pelle',
            lastName: 'Politi',
            phone: "99000320",
            email: "pellepolli@gmail.com",
            birthDate: new Date(2000, 9, 2),
            access: 'Ordinary',
            roles: ['Teknisk ansvarlig', "Barpersonell kveld", "Barpersonell dag", "Lydtekniker", "Lystekniker"],
            points: 12
        }, {
            firstName: 'Pernille',
            lastName: 'Konsti Augustus',
            phone: "45323123",
            email: "peraugustus@gmail.com",
            birthDate: new Date(1997, 11, 19),
            access: 'Shift leader',
            roles: ['Ansvarsvakt', "Barpersonell kveld", "Barpersonell dag"],
            points: 20
        }
    ]

    return (
        <>
            <Container my={40}>
                <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                    <Title order={2} ta="center" mt="md" mb={10}>
                        Frivillige
                    </Title>

                    <ScrollArea>
                        <MembersList members={members} />
                    </ScrollArea>
                    
                </Paper>
            </Container>
    
            <p>ingen her om sommeren</p>
        </>
    );
}

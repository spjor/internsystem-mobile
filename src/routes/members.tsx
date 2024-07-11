import { Container, Paper, Title } from "@mantine/core";
import CreateMemberForm from "src/features/members/components/create-member-form";

export default function Members() {
    return (
        <>
            <Container size={500} my={40}>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                <Title order={2} ta="center" mt="md" mb={10}>
                    Legg til ny frivillig
                </Title>

                <CreateMemberForm onSuccess={() => {}} />
            </Paper>
        </Container>
    
        <p>ingen her om sommeren</p>
            
        </>
    );
}

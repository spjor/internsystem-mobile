import { Container, Paper, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import NewMemberForm from "src/routes/members/components/new-member-form";

export default function NewMember() {
    const navigate = useNavigate();
    
    const navigateToMembers = () => navigate("/members");

    return (
        <>
            <Container size={500} my={40}>
                <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                    <Title order={2} ta="center" mt="md" mb={10}>
                        Legg til ny frivillig
                    </Title>

                    <NewMemberForm onSuccess={navigateToMembers} />
                </Paper>
            </Container>    
        </>
    );
}
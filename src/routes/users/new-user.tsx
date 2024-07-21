import { Container, Paper, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import CreateUserForm from "src/features/users/components/create-user-form";

export default function NewUser() {
    const navigate = useNavigate();
    
    const navigateToUsers = () => navigate("/users");

    return (
        <>
            <Title order={2} ta="center" mt="md" mb={10}>
                Legg til ny frivillig
            </Title>

            <Container size={420} my={40}>
                <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                    <CreateUserForm onSuccess={navigateToUsers} />
                </Paper>  
            </Container>
        </>
    );
}
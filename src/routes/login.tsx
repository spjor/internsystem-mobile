import {  Center, Container, Paper, Title } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import KronbarLogo from 'src/components/logo/kronbar-logo';
import LoginForm from 'src/features/auth/components/login-form';
import useAuth from 'src/hooks/use-auth';

export default function Login() {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated()) {
        navigate("/");
    }

    const onLoggedIn = () => navigate("/");

    return (
        <Container size={420} my={40}>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                <Center>
                    <KronbarLogo size="180px" />
                </Center>
                
                <Title order={2}  ta="center" mt="md" mb={10}>
                    Logg inn
                </Title>

                <LoginForm onSuccess={onLoggedIn}/>
            </Paper>
        </Container>
    );
}

import { Button, Center, Container, Paper, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useNavigate } from 'react-router-dom';
import KronbarLogo from 'src/components/logo/kronbar-logo';
import useAuth from 'src/hooks/use-auth';

export default function Login() {
    const { isAuthenticated, login } = useAuth();
    const navigate = useNavigate();

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            phone: '',
            password: '',
        },
    });

    if (isAuthenticated()) {
        navigate("/");
    }

    const handleSubmit = (data: typeof form.values) => {
        login(data.phone, data.password).then(() => navigate("/"));
    }

    return (
        <Container size={420} my={40}>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md" >
                <Center>
                    <KronbarLogo size="180px" />
                </Center>
                <Title order={2}  ta="center" mt="md" mb={10}>
                    Logg inn
                </Title>

                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            required
                            label="Telefon"
                            autoComplete="tel-national"
                            autoFocus
                            key={form.key('phone')}
                            {...form.getInputProps('phone')}
                        />

                        <PasswordInput
                            required
                            label="Passord"
                            autoComplete="current-password"
                            key={form.key('password')}
                            {...form.getInputProps('password')}
                        />
                    </Stack>

                    <Button type="submit" fullWidth mt="md" radius="md">
                        Logg inn
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}

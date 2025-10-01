import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Stack, PasswordInput, Alert, Container, Center, Title, Paper } from "@mantine/core";
import { useForm } from "@mantine/form";
import { resetPassword } from 'src/features/users/services/user-service';
import KronbarLogo from 'src/components/logo/kronbar-logo';

export default function PasswordReset() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            newPassword: '',
            confirmPassword: '',
        },
        validate: {
            newPassword: (value) => 
                value.length < 6 ? 'Passordet må være minst 6 tegn' : null,
            confirmPassword: (value, values) =>
                value !== values.newPassword ? 'Passordene stemmer ikke overens' : null,
        },
    });

    const handleSubmit = async (data: typeof form.values) => {
        if (!token) {
            setError('Ugyldig eller manglende token');
            return;
        }

        setLoading(true);
        setError('');
        setMessage('');
        
        try {
            await resetPassword(token, data.newPassword);
            setMessage('Passordet er tilbakestilt! Omdirigerer til innlogging...');
            
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err: any) {
            if (err?.response?.status === 401 || err?.message?.includes('token')) {
                setError('Ugyldig eller utløpt token. Be om en ny tilbakestillingslenke.');
            } else {
                setError('Kunne ikke tilbakestille passord. Prøv igjen.');
            }
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <Container size={420} my={40}>
                <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                    <Alert color="red">
                        Ugyldig tilbakestillingslenke. Vennligst be om en ny lenke.
                    </Alert>
                    <Button
                        onClick={() => navigate('/request-reset-password')}
                        fullWidth
                        mt="md"
                        radius="md"
                    >
                        Be om ny lenke
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container size={420} my={40}>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <Center>
                    <KronbarLogo size="180px" />
                </Center>
                <Title order={2} ta="center" mt="md" mb="lg">
                    Tilbakestill Passord
                </Title>
                
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        {error && (
                            <Alert color="red" variant="light">
                                {error}
                            </Alert>
                        )}
                        {message && (
                            <Alert color="green" variant="light">
                                {message}
                            </Alert>
                        )}
                        
                        <PasswordInput
                            required
                            label="Nytt Passord"
                            placeholder="Skriv inn nytt passord"
                            autoComplete="new-password"
                            autoFocus
                            disabled={loading}
                            key={form.key('newPassword')}
                            {...form.getInputProps('newPassword')}
                        />
                        
                        <PasswordInput
                            required
                            label="Bekreft Passord"
                            placeholder="Bekreft nytt passord"
                            autoComplete="new-password"
                            disabled={loading}
                            key={form.key('confirmPassword')}
                            {...form.getInputProps('confirmPassword')}
                        />
                        
                        <Button 
                            type="submit" 
                            fullWidth 
                            radius="md"
                            loading={loading}
                            disabled={!!message}
                        >
                            Tilbakestill Passord
                        </Button>
                        
                        <Button
                            onClick={() => navigate('/login')}
                            fullWidth
                            radius="md"
                            variant="default"
                            disabled={loading}
                            style={{ backgroundColor: '#f8d7da', color: '#721c24', border: 'none' }}
                        >
                            Tilbake til innlogging
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
import { useState } from 'react';
import { Button, Stack, TextInput, Alert, Container, Center, Title, Paper } from "@mantine/core";
import { useForm } from "@mantine/form";
import { requestPasswordReset } from 'src/features/users/services/user-service';
import KronbarLogo from 'src/components/logo/kronbar-logo';

export default function RequestPasswordReset() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            email: '',
        },
        validate: {
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Ugyldig e-postadresse'),
        },
    });

    const handleSubmit = async (data: typeof form.values) => {
        setLoading(true);
        setError('');
        setMessage('');
        
        try {
            await requestPasswordReset(data.email);
            setMessage('Tilbakestillingslenke sendt til din e-post. Sjekk også spam-mappen.');
            form.reset();
        } catch (err: any) {
            if (err?.response?.status === 404 || err?.message?.includes('not found') || err?.message?.includes('does not exist')) {
                setError('Denne e-posten finnes ikke');
            } else {
                setError('Kunne ikke sende tilbakestillingslenke. Prøv igjen.');
            }
        } finally {
            setLoading(false);
        }
    };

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
                        
                        <TextInput
                            required
                            label="E-post"
                            placeholder="Skriv inn din e-post"
                            autoComplete="email"
                            autoFocus
                            disabled={loading}
                            key={form.key('email')}
                            {...form.getInputProps('email')}
                        />
                        
                        <Button 
                            type="submit" 
                            fullWidth 
                            radius="md" 
                            loading={loading}
                            style={{ marginTop: '1rem' }}
                        >
                            Send tilbakestillingslenke
                        </Button>
                        
                        <Button
                            onClick={() => window.location.href = "/login"}
                            fullWidth
                            radius="md"
                            variant="default"
                            disabled={loading}
                            style={{ marginTop: '1rem', backgroundColor: '#f8d7da', color: '#721c24', border: 'none' }}
                        >
                            Tilbake til innlogging
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
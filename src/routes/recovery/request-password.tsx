import React, { useState } from 'react';
import { Button, Stack, TextInput, Alert, Container, Center, Title, Paper } from "@mantine/core";
import { useForm } from "@mantine/form";
import { requestPasswordReset } from 'src/features/users/services/user-service';
import KronbarLogo from 'src/components/logo/kronbar-logo';

export default function RequestPasswordReset() {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            email: '',
        },
    });

    const [message, setMessage] = useState('');

    const handleSubmit = async (data: typeof form.values) => {
        try {
            await requestPasswordReset(data.email);
            setMessage('Password reset link sent to your email, please check SPAM');
        } catch (error) {
            setMessage('Failed to send password reset link');
        }
    };

    return (
        <Container size={420} my={40}>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <Center>
                    <KronbarLogo size="180px" />
                </Center>
                <Title order={2} ta="center" mt="md" mb="lg">
                    Password Reset
                </Title>
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <TextInput
                            required
                            label="Email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            autoFocus
                            key={form.key('email')}
                            {...form.getInputProps('email')}
                        />
                        <Button type="submit" fullWidth mt="md" radius="md">Send Password Reset Link</Button>
                        {message && <Alert color="green" mt="md">{message}</Alert>}
                        <Button
                            onClick={() => window.location.href = "/login"}
                            fullWidth
                            mt="md"
                            radius="md"
                        >
                            Go to Login
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}

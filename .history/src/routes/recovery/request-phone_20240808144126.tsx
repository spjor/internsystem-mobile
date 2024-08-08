import React, { useState } from 'react';
import { Button, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { requestPasswordReset } from 'src/features/users/services/user-service';
import { Container, Center } from '@mantine/core';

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
            setMessage('Password reset link sent to your email');
        } catch (error) {
            setMessage('Failed to send password reset link');
        }
    };

    return (
        <Center style={{ height: '100vh' }}>
            <Container size="xs">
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
                    </Stack>
                    <Button type="submit" fullWidth mt="md" radius="md">Send Password Reset Link</Button>
                    {message && <p>{message}</p>}
                    <Button
                      onClick={() => window.location.href = "/login"}
                      fullWidth
                      mt="md"
                      radius="md"
                    >
                      Go to Login
                    </Button>
                </form>
            </Container>
        </Center>
    );
}

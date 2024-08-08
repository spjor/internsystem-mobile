import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button, Stack, PasswordInput, Alert, Container, Center, Title, Paper } from "@mantine/core";
import { useForm } from "@mantine/form";
import { resetPassword } from 'src/features/users/services/user-service';
import KronbarLogo from 'src/components/logo/kronbar-logo';

export default function PasswordReset() {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            newPassword: '',
            confirmPassword: '',
        },
        validate: {
            confirmPassword: (value, values) =>
                value !== values.newPassword ? 'Passwords do not match' : null,
        },
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    const handleSubmit = async (data: typeof form.values) => {
        try {
            if (token) {
                await resetPassword(token, data.newPassword);
                setMessage('Password has been reset successfully');
                setError('');
            } else {
                setError('Invalid or missing token');
                setMessage('');
            }
        } catch (error) {
            setError('Failed to reset password');
            setMessage('');
        }
    };

    return (
        <Container size={420} my={40}>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <Center>
                    <KronbarLogo size="180px" />
                </Center>
                <Title order={2} ta="center" mt="md" mb="lg">
                    Reset Password
                </Title>
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <PasswordInput
                            required
                            label="New Password"
                            placeholder="Enter your new password"
                            autoComplete="new-password"
                            key={form.key('newPassword')}
                            {...form.getInputProps('newPassword')}
                        />
                        <PasswordInput
                            required
                            label="Confirm Password"
                            placeholder="Confirm your new password"
                            autoComplete="new-password"
                            key={form.key('confirmPassword')}
                            {...form.getInputProps('confirmPassword')}
                        />
                        <Button type="submit" fullWidth mt="md" radius="md">Reset Password</Button>
                        {message && <Alert color="green" mt="md">{message}</Alert>}
                        {error && <Alert color="red" mt="md">{error}</Alert>}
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

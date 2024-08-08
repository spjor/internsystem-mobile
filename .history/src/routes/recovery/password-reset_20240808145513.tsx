import React, { useState } from 'react';
import { Button, Stack, PasswordInput, Container, Center, Title, Alert } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useLocation } from 'react-router-dom';
import { resetPassword } from 'src/features/users/services/user-service';

const ResetPassword = () => {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            newPassword: '',
        },
    });

    const handleSubmit = async (data: typeof form.values) => {
        try {
            await resetPassword(token!, data.newPassword);
            setMessage('Password has been reset successfully.');
            setError('');
        } catch (error: any) {
            setError(error.response?.data?.message || "An error occurred");
            setMessage('');
        }
    };

    return (
        <Container size="xs" style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Stack>
                <Title ta="center">Reset Password</Title>
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack>
                        <PasswordInput
                            required
                            label="New Password"
                            placeholder="Enter new password"
                            autoComplete="new-password"
                            key={form.key('newPassword')}
                            {...form.getInputProps('newPassword')}
                        />
                    </Stack>
                    <Button type="submit" fullWidth mt="md" radius="md">Reset Password</Button>
                </form>
                {message && <Alert color="green">{message}</Alert>}
                {error && <Alert color="red">{error}</Alert>}
                <Button
                    onClick={() => window.location.href = "/login"}
                    fullWidth
                    mt="md"
                    radius="md"
                >
                    Go to Login
                </Button>
            </Stack>
        </Container>
    );
};

export default ResetPassword;

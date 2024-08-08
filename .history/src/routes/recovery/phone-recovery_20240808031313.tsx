import React, { useState } from 'react';
import { Button, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { recoverPhone } from 'src/features/users/services/user-service';
import { useLocation } from 'react-router-dom';

export default function PhoneRecovery() {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const token = params.get('token') || '';

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            token: token,
        },
    });

    const [message, setMessage] = useState('');

    const handleSubmit = async (data: typeof form.values) => {
        try {
            await recoverPhone(data.token);
            setMessage('Phone number has been verified successfully');
        } catch (error) {
            setMessage('Failed to verify phone number');
        }
    };

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
                <TextInput
                    required
                    label="Token"
                    autoComplete="off"
                    autoFocus
                    key={form.key('token')}
                    {...form.getInputProps('token')}
                />
            </Stack>
            <Button type="submit" fullWidth mt="md" radius="md">Verify Phone</Button>
            {message && <p>{message}</p>}
        </form>
    );
}

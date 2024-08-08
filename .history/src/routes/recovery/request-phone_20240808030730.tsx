import React, { useState } from 'react';
import { Button, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { requestPhoneRecovery } from 'src/features/users/services/user-service';

export default function RequestPhoneRecovery() {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            phone: '',
        },
    });

    const [message, setMessage] = useState('');

    const handleSubmit = async (data: typeof form.values) => {
        try {
            await requestPhoneRecovery(data.phone);
            setMessage('Recovery link sent to your email');
        } catch (error) {
            setMessage('Failed to send recovery link');
        }
    };

    return (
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
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md">
                Send Recovery Link
            </Button>

            {message && <p>{message}</p>}
        </form>
    );
}

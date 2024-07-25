import React from 'react';
import { Stack, PasswordInput, Button, Text, Fieldset } from '@mantine/core';

const ChangePassword: React.FC = () => {
    
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
    
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack>
                <Fieldset legend="Change Password">
                    <PasswordInput
                        label="Current Password"
                        placeholder="Enter your current password"
                        required
                    />
                    <PasswordInput
                        label="New Password"
                        placeholder="Enter a new password"
                        required
                    />
                    <PasswordInput
                        label="Confirm New Password"
                        placeholder="Confirm your new password"
                        required
                    />
                    {error && <Text color="red">{error}</Text>}
                </Fieldset>
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md">
                Update Password
            </Button>
        </form>
    );
};

export default ChangePassword;

import React, { useState } from 'react';
import { Stack, PasswordInput, Button, Text, Fieldset } from '@mantine/core';
import { verifyPassword, updateUserPassword } from 'src/features/users/services/user-service';
import useAuth from 'src/hooks/use-auth';

const ChangePassword: React.FC = () => {
    const { getUserId } = useAuth();
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
       
        if (newPassword !== confirmPassword) {
            setError("Nytt passord og bekreftelse stemmer ikke overens.");
            return;
        }

        try {
            const phone = getUserId();
            const isVerified = await verifyPassword(phone, currentPassword);

            if (!isVerified) {
                setError("Nåværende passord er feil.");
                return;
            }
     
            await updateUserPassword(phone, newPassword);
            alert("Passord oppdatert.");
        } catch (err) {
            console.error("Error changing password:", err);
            setError("En feil oppstod under oppdatering av passord.");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <Stack>
                <Fieldset legend="Endre passord" style={{ padding: '20px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <PasswordInput
                        label="Nåværende passord"
                        placeholder="Skriv inn ditt nåværende passord"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.currentTarget.value)}
                    />
                    <PasswordInput
                        label="Nytt passord"
                        placeholder="Skriv inn et nytt passord"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.currentTarget.value)}
                    />
                    <PasswordInput
                        label="Bekreft nytt passord"
                        placeholder="Bekreft ditt nye passord"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.currentTarget.value)}
                    />
                    {error && <Text color="red">{error}</Text>}
                </Fieldset>
            </Stack>
            <Button type="submit" fullWidth mt="md" radius="md" style={{ maxWidth: '400px', margin: 'auto' }}>
                Oppdater passord
            </Button>
        </form>
    );
};

export default ChangePassword;
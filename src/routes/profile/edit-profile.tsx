import React, { useState } from 'react';
import { Stack, TextInput, Button, Text, Fieldset } from '@mantine/core';
import { updateUserEmail, updateUserPhone } from 'src/features/users/services/user-service';
import useAuth from 'src/hooks/use-auth';

const EditProfile: React.FC = () => {
    const { getUserId, logout } = useAuth();
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const validatePhone = (phoneNumber: string): boolean => {
        return /^[0-9]{8}$/.test(phoneNumber);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);

        const userId = getUserId();
        
        try {
            if (phone && !validatePhone(phone)) {
                throw new Error("Telefonnummer må være nøyaktig 8 siffer");
            }

            if (email) {
                await updateUserEmail(userId, email);
                setSuccess("E-post oppdatert.");
            }

            if (phone) {
                try {
                    await updateUserPhone(userId, phone);
                    setSuccess("Telefonnummer oppdatert. Du vil bli logget ut av sikkerhetsgrunner.");
                    
                    setPhone('');
                    
                    setTimeout(() => {
                        logout();
                        window.location.href = '/login';
                    }, 2000);
                    
                } catch (error) {
                    throw error;
                }
            }

            if (!email && !phone) {
                setError("Vennligst fyll ut minst ett felt for å oppdatere.");
            }

        } catch (err: any) {
            console.error("Error updating profile:", err);
            
            if (err.response?.status === 400) {
                setError("Ugyldig input. Vennligst sjekk dataene dine og prøv igjen.");
            } else if (err.response?.status === 409) {
                setError("Telefonnummer eksisterer allerede. Vennligst bruk et annet nummer.");
            } else if (err.message) {
                setError(err.message);
            } else {
                setError("En feil oppstod under oppdatering av profilen.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <Stack>
                <Fieldset legend="Rediger personlig informasjon" style={{ padding: '20px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <TextInput
                        label="E-post"
                        placeholder="Skriv inn din e-post"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.currentTarget.value)}
                    />
                    <TextInput
                        label="Telefon (8 siffer)"
                        placeholder="12345678"
                        value={phone}
                        maxLength={8}
                        onChange={(event) => {
                            const value = event.currentTarget.value.replace(/\D/g, '');
                            setPhone(value);
                        }}
                        error={phone && !validatePhone(phone) ? "Telefon må være nøyaktig 8 siffer" : null}
                    />
                    {error && <Text color="red">{error}</Text>}
                    {success && <Text color="green">{success}</Text>}
                </Fieldset>
            </Stack>
            <Button 
                type="submit" 
                fullWidth 
                mt="md" 
                radius="md" 
                loading={loading}
                disabled={(!email && !phone) || (!!phone && !validatePhone(phone))}
                style={{ maxWidth: '400px', margin: 'auto' }}
            >
                Lagre endringer
            </Button>
        </form>
    );
};

export default EditProfile;
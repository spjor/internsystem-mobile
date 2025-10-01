import { Alert, Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form"
import { useState } from "react";
import useAuth from "src/hooks/use-auth";

interface LoginFormProps {
    onSuccess: () => void
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
    const { login } = useAuth();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            phone: '',
            password: '',
        },
    });
    
    const handleSubmit = async (data: typeof form.values) => {
        setLoading(true);
        setError(null);
        
        try {
            await login(data.phone, data.password);
            onSuccess();
        } catch (err) {
            setError("Feil telefonnummer eller passord");
        } finally {
            setLoading(false);
        }
    }
    
    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
                {error && (
                    <Alert color="red" variant="light">
                        {error}
                    </Alert>
                )}
                
                <TextInput
                    required
                    label="Telefon"
                    autoComplete="tel-national"
                    autoFocus
                    key={form.key('phone')}
                    {...form.getInputProps('phone')}
                />
                
                <PasswordInput
                    required
                    label="Passord"
                    autoComplete="current-password"
                    key={form.key('password')}
                    {...form.getInputProps('password')}
                />
            </Stack>
            
            <Button 
                type="submit" 
                fullWidth 
                mt="md" 
                radius="md"
                loading={loading}
            >
                Logg inn
            </Button>
            
            <Button
                onClick={() => window.location.href = "/request-reset-password"}
                fullWidth
                mt="md"
                radius="md"
                variant="subtle"
            >
                Glemt Passord?
            </Button>
        </form>
    );
}
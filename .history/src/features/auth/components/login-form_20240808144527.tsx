import { Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form"
import { Link } from "react-router-dom";
import useAuth from "src/hooks/use-auth";

interface LoginFormProps {
    onSuccess: () => void
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
    const { login } = useAuth();

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            phone: '',
            password: '',
        },
    });

    const handleSubmit = (data: typeof form.values) => {
        login(data.phone, data.password).then(onSuccess);
    }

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

                <PasswordInput
                    required
                    label="Passord"
                    autoComplete="current-password"
                    key={form.key('password')}
                    {...form.getInputProps('password')}
                />
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md">
                Logg inn
            </Button>


            <Button
          onClick={() => window.location.href = "/request-password-reset"}
          fullWidth
          mt="md"
          radius="md"
        >
         Glemt Passord?
        </Button>
        </form>
    );
}
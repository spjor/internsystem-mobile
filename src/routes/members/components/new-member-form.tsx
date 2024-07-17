import { Button, Checkbox, Fieldset, PasswordInput, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { useForm } from "@mantine/form";
import useRegisterMember from "../hooks/use-register-member";

interface NewMemberFormProps {
    onSuccess: () => void
}

export default function NewMemberForm({ onSuccess }: NewMemberFormProps) {
    const { createMember } = useRegisterMember();

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            firstName: '',
            lastName: '',
            phone: '',
            password: ''
        }
    });

    const handleSubmit = (data: typeof form.values) => {
        console.log(data)
        
        const request = {
            Phone: data.phone,
            Name: `${data.firstName} ${data.lastName}`,
            Password: data.password,
        }

        createMember(request)
            .then((phone) =>  {
                console.log(phone)
                onSuccess();
            })
            .catch((error) => {
                console.log(error)
            });
    }

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
                <Fieldset legend="Personopplysninger">
                    <TextInput                        
                        label="Fornavn"
                        required
                        autoFocus
                        key={form.key('firstName')}
                        {...form.getInputProps('firstName')}
                    />
                    <TextInput                        
                        label="Etternavn"
                        required
                        key={form.key('lastName')}
                        {...form.getInputProps('lastName')}
                    />
                    <TextInput
                        label="Telefon"
                        required
                        key={form.key('phone')}
                        {...form.getInputProps('phone')}
                    />
                    <PasswordInput 
                        label="Passord"
                        required
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />
                </Fieldset>

                <Fieldset legend="Annet">
                    <Checkbox size="xs" label={<TermsLabel />} />
                </Fieldset>
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md">
                Legg til
            </Button>
        </form>
    );
}

function TermsLabel() {
    const terms = "Ny frivillig godtar å selge sin sjel og sitt privatliv til Kronbar. Vår nye venn lover å alltid stille på vakt hver dag, aldri si nei, og leve sitt liv til ære for Kronbar. De kongelige (styret) i Kronbar, eller deres beskyttere (ansvarsvakter), lover å aldri be om tjenester som vil bringe vanære over denne nye baring. Baringen skal alltid bringe godt humør og helle masse pils (eller kaffe) på vakt. Kronbar vil så alltid tilby et sted å være (unntatt mellom 03:00 og 07:00 elns (07:00 til 23:00 om sommeren 2024 (dette endrer seg hele tiden seg))), vennskap og øl. Er dette forstått?";

    return (
        <Tooltip multiline label={terms}>
            <Text size="xs" lineClamp={1}>
                {terms}
            </Text>
        </Tooltip>
    );
}

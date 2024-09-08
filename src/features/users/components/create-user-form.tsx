import { Button, Checkbox, Fieldset, MultiSelect, PasswordInput, Select, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { hasLength, isEmail, isNotEmpty, matches, useForm } from "@mantine/form";
import useCreateUser from "../hooks/use-create-user";
import useRoles from "src/features/roles/hooks/use-roles"; 

interface CreateUserFormProps {
    onSuccess: (phone: string) => void
}

export default function CreateUserForm({ onSuccess }: CreateUserFormProps) {
    const { data: rolesData, isLoading: isLoadingRoles } = useRoles();
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            name: '',
            phone: '',
            email: '',
            ssn: '',
            roles: [] as number[],  
            password: '',
            priviledge: '1'
        },

        validate: {
            name: hasLength({ min: 2 }, 'Navn må være minst 2 bokstaver'),
            phone: hasLength({ min: 8 }, 'Telefon må være minst 8 siffer'),
            email: isEmail('Ugyldig e-post'),
            ssn: matches(/^[0-9]{1,6}$/, 'Fødselsdato må være nøyaktig 6 siffer'),
            roles: (value) => (value.length > 0 ? null : 'Vennligst velg minst en rolle'),
            password: isNotEmpty('Passord er påkrevd'),
            priviledge: isNotEmpty('Du må velge et tilgangsnivå')
        },        

        validateInputOnBlur: true,
        enhanceGetInputProps: () => ({
            radius: "sm",
            variant: "default",
        }),

    });

    const createUser = useCreateUser();

    const handleSubmit = async ({ roles, priviledge, ...other }: typeof form.values) => {
        console.log({
            roles: roles, 
            priviledge: parseInt(priviledge),
            ...other
        });
    
        
        
        createUser.mutate({
            roles: roles,  
            priveledge: parseInt(priviledge),
            ...other

        }, {
            onSuccess: ({ phone }) => onSuccess(phone)
        });
    }

    const fieldsetProps = {
        radius: "md",
    }

    const priviledges = [
        {
            label: 'Ordinær',
            value: '1'
        }, {
            label: 'Ansvarsvakt',
            value: '2'
        }, {
            label: 'Superbruker',
            value: '3'
        }
    ]

    return (
        <form onSubmit={form.onSubmit(handleSubmit)} > 
            <Stack gap="xs">
                <Fieldset legend="Personopplysninger" {...fieldsetProps}>
                    <TextInput                        
                        label="Navn"
                        autoFocus
                        minLength={2}
                        key={form.key('name')}
                        {...form.getInputProps('name')}
                    />
                    <TextInput
                        label="Telefon"
                        type="number"
                        minLength={8}
                        key={form.key('phone')}
                        {...form.getInputProps('phone')}
                    />
                    <TextInput
                        label="E-post"
                        key={form.key('email')}
                        {...form.getInputProps('email')}
                    />
                    <TextInput
                        label="Fødselsdato"
                        description="Første 6 siffer i fødselsnummer"
                        type="number"
                        minLength={6}
                        maxLength={6}
                        key={form.key('ssn')}
                        {...form.getInputProps('ssn')}
                    />
                </Fieldset>

                <Fieldset legend="Roller" {...fieldsetProps}>
                <MultiSelect
                        label="Brukergrupper"
                        data={rolesData?.map(role => ({ value: role.roleId.toString(), label: role.description })) || []}  // Convert roleId to string
                        withScrollArea={false}
                        searchable
                        disabled={isLoadingRoles} 
                        key={form.key('roles')}
                        {...form.getInputProps('roles')}
/>

                    <Select
                        label="Tilgangsnivå"
                        data={priviledges}
                        key={form.key('priviledge')}
                        {...form.getInputProps('priviledge')}
                    />
                </Fieldset>

                <Fieldset legend="Sikkerhet" {...fieldsetProps}>
                    <PasswordInput 
                        label="Passord"
                        autoComplete="new-password"
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />
                </Fieldset>

                <Stack my="xs">
                    <Checkbox  label={<TermsLabel />} mx="xs" size="xs" />

                    <Button type="submit" fullWidth radius="md">
                        Legg til
                    </Button>
                </Stack>
            </Stack>
        </form>
    );
}

function TermsLabel() {
    const terms = "Ny frivillig godtar å selge sitt privatliv og sin sjel til Kronbar. Vår nye venn lover å alltid stille på vakt hver dag, aldri si nei, og leve sitt liv til ære for Kronbar. De kongelige (styret) i Kronbar, eller deres beskyttere (ansvarsvakter), lover å aldri be om tjenester som vil bringe vanære over denne nye baring. Baringen skal alltid bringe godt humør og helle masse pils (eller kaffe) på vakt. Kronbar vil så alltid tilby et sted å være (unntatt mellom 03:00 og 07:00 elns (07:00 til 23:00 om sommeren 2024 (dette endrer seg hele tiden seg))), vennskap og øl. (Dette er ikke bindene.)";

    return (
        <Tooltip multiline label={terms}>
            <Text size="xs" lineClamp={1}>
                {terms}
            </Text>
        </Tooltip>
    );
}

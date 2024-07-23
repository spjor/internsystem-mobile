import { Button, Checkbox, Fieldset, Group, PasswordInput, Select, Stack, Text, TextInput, Tooltip } from "@mantine/core";
import { useForm } from "@mantine/form";
import useCreateUser from "../hooks/use-create-user";
import Role from "src/types/role";

interface CreateUserFormProps {
    onSuccess: (phone: string) => void
}

export default function CreateUserForm({ onSuccess }: CreateUserFormProps) {
    const createUser = useCreateUser();
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            name: '',
            phone: '',
            email: '',
            ssn: '',
            roles: [] as string[],
            password: '',
            priviledge: 'Ordinær'
        }
    });

    const roles = [{
        id: 1,
        description: "idk (frontend test data)"
    }] as Role[];

    const priviledges = [
        {
            label: 'Ordinær',
            id: '1'
        }, {
            label: 'Ansvarsvakt',
            id: '2'
        }, {
            label: 'Superbruker',
            id: '3'
        }
     ]

    const getPriviledge = (label: string) => {
        const id = priviledges.filter((p) => (p.label == label))[0].id;

        return Number.parseInt(id);
    }

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        createUser.mutate({
            name: input.name,
            phone: input.phone,
            email: input.email,
            ssn: input.ssn,
            roles: input.roles.map((role) => parseInt(role)),
            password: input.password,
            priviledge: getPriviledge(input.priviledge)

        }, {
            onSuccess: ({ phone }) => onSuccess(phone)
        });
    }

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
                <Fieldset legend="Personopplysninger">
                    <TextInput                        
                        label="Navn"
                        required
                        autoFocus
                        key={form.key('name')}
                        {...form.getInputProps('name')}
                    />
                    <TextInput
                        label="Telefon"
                        required
                        key={form.key('phone')}
                        {...form.getInputProps('phone')}
                    />
                    <TextInput
                        label="E-post"
                        required
                        key={form.key('email')}
                        {...form.getInputProps('email')}
                    />
                    <TextInput 
                         label="Fødselsdag"
                         description="Første 6 siffer i personnummer"
                         required
                         key={form.key('ssn')}
                         {...form.getInputProps('ssn')}
                    />
                    <PasswordInput 
                        label="Passord"
                        required
                        key={form.key('password')}
                        {...form.getInputProps('password')}
                    />
                </Fieldset>    

                <Fieldset legend="Grupper">
                    <Checkbox.Group
                        label="Roles"
                        required
                        key={form.key('roles')}
                        {...form.getInputProps('roles')}
                    >
                        <Group mt="xs">
                            {roles.map((role) => <Checkbox label={role.description} value={`${role.id}`} />)}
                        </Group>
                    </Checkbox.Group>
                </Fieldset>
                
                <Fieldset legend="Tilgang">
                    <Select
                        label="Tilgangsnivå"
                        required
                        data={priviledges.map((p) => p.label)}
                        defaultValue={priviledges[0].label}
                        key={form.key('priviledge')}
                        {...form.getInputProps('priviledge')}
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
    const terms = "Ny frivillig godtar å selge sin sjel og sitt privatliv til Kronbar. Vår nye venn lover å alltid stille på vakt hver dag, aldri si nei, og leve sitt liv til ære for Kronbar. De kongelige (styret) i Kronbar, eller deres beskyttere (ansvarsvakter), lover å aldri be om tjenester som vil bringe vanære over denne nye baring. Baringen skal alltid bringe godt humør og helle masse pils (eller kaffe) på vakt. Kronbar vil så alltid tilby et sted å være (unntatt mellom 03:00 og 07:00 elns (07:00 til 23:00 om sommeren 2024 (dette endrer seg hele tiden seg))), vennskap og øl. (Dette er ikke bindene.)";

    return (
        <Tooltip multiline label={terms}>
            <Text size="xs" lineClamp={1}>
                {terms}
            </Text>
        </Tooltip>
    );
}

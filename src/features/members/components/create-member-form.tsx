import { Button, Checkbox, Divider, Fieldset, Group, MultiSelect, Radio,  Stack, Text, Textarea, TextInput, Tooltip } from "@mantine/core";
import { DateInput } from '@mantine/dates';
import { useForm } from "@mantine/form";

interface AddMemberFormProps {
    onSuccess: () => void
}

export default function CreateMemberForm({ onSuccess }: AddMemberFormProps) {
    const form = useForm({
        mode: 'uncontrolled',
      
    });

    const handleSubmit = (data: typeof form.values) => {
        console.log(data)
        onSuccess();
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
                    <TextInput                        
                        label="E-post"
                        required
                        key={form.key('email')}
                        {...form.getInputProps('email')}
                    />
                    <DateInput 
                    label="Fødselsdato"
                    required
                    key={form.key('birthDate')}
                    {...form.getInputProps('birthDate')}/>
                </Fieldset>
                

                <Fieldset legend="Tilgang">
                    <Radio.Group
                        label="Velg nye spedbarnets tilgangsnivå på internsiden"
                        required
                        key={form.key('access')}
                        {...form.getInputProps('access')}    
                    >
                        <Group mt="xs">
                            <Radio value="ordinary" label="Ordinær" />
                            <Radio value="shift leader" label="Ansvarsvakt" />
                            <Radio value="superuser" label="Superbruker" />
                        </Group>
                    </Radio.Group>
                </Fieldset>

                <Fieldset legend="Roller">
                    <MultiSelect
                        label="Velg kronbaringens roller/grupper"
                        searchable
                        required
                        data={[
                             { value: "bartender", label: "Barpersonell kveld" },
                            { value: "barista", label: "Barpersonell dag" },
                            { value: "sound technician", label: "Lydtekniker" },
                            { value: "light technician", label: "Lystekniker" },
                            { value: "shift leader", label: "Ansvarsvakt" }
                        ]}
                        key={form.key('groups')}
                        {...form.getInputProps('groups')}  
                        
                    />
                </Fieldset>

                <Fieldset legend="Studie">
                    <TextInput                        
                        label="Klasse"
                        required
                        key={form.key('class')}
                        {...form.getInputProps('class')}
                    />
                </Fieldset>

                <Fieldset legend="Annet">
                    <Textarea                     
                        label="Noen fine kommentarer om vår nye godklump?"
                        key={form.key('comment')}
                        {...form.getInputProps('comment')}
                    />

                    <Divider my="xs" />
                    <Checkbox size="xs" label={<TermsLabel />} />
                </Fieldset>
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md">
                Legg til kronbaring
            </Button>
        </form>
    );
}

function TermsLabel() {
    const terms = "Ny frivillig godtar å selge sin sjel og sitt privatliv til Kronbar. Vår nye venn lover å alltid stille på vakt hver dag, aldri si nei, og leve sitt liv til ære for Kronbar. De kongelige (styret) i Kronbar, eller deres beskyttere (ansvarsvakter), lover å aldri be om tjenester som vil bringe vanære over denne nye baring. Baringen skal alltid bringe godt humør og helle masse pils (eller kaffe) på vakt. Kronbar vil så alltid tilby et sted å være (unntatt mellom 03:00 og 07:00 elns (07:00 til 23:00 om sommeren 2024 (dette endrer seg hele tiden seg))), vennskap og øl. Er dette forstått?";

    return (
        <Tooltip multiline label={terms}>
            <Text size="xs" lineClamp={1}>¨
                {terms}
            </Text>
        </Tooltip>
    );
}

import { Button, Checkbox, Divider, Fieldset, Select,  Stack, Text, Textarea, TextInput, Tooltip } from "@mantine/core";
import { useForm } from "@mantine/form";
import DateInput from "src/components/inputs/date-input";

interface AddMemberFormProps {
    onSuccess: () => void
}

export default function CreateMemberForm({ onSuccess }: AddMemberFormProps) {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            firstName: '',
            lastName: '',
            phone: '',
            email: '',
            access: 'ordinary',
        }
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
                        label="Fødselsdag"
                        required
                        key={form.key('birthDate')}
                        {...form.getInputProps('birthData')} 
                    />  
                </Fieldset>
                

                <Fieldset legend="Tilgang">
                    <Select
                        label="Velg nye barn sitt tilgangsnivå på internsiden"
                        data= {[
                            { value: "ordinary", label :"Ordinær" },
                            { value: "shift leader", label: "Ansvarsvakt" },
                            { value: "superuser", label: "Superbruker" }
                        ]}
                        key={form.key('access')}
                        {...form.getInputProps('access')}    
                    />
                </Fieldset>

                <Fieldset legend="Brukergrupper">
                    <Checkbox.Group 
                        label="Velg kronbaringens roller/grupper"
                        required
                        key={form.key('groups')}
                        {...form.getInputProps('groups')}  
                    >
                        <Checkbox value="bartender" label="Barpersonell kveld" />
                        <Checkbox value="barista" label="Barpersonell dag" />
                        <Checkbox value="sound technician" label="Lydtekniker" />
                        <Checkbox value="light technician" label="Lystekniker"  />
                        <Checkbox value="shift leader" label="Ansvarsvakt" />
                    </Checkbox.Group>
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

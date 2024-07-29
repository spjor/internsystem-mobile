import { useForm } from "@mantine/form";
import useCreateEvent from "../hooks/use-create-event"
import { Button, Fieldset, NumberInput, Select, Textarea, TextInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import useAuth from "src/hooks/use-auth";

interface CreateEventFormProps {
    onSuccess: (id: number) => void
}

export default function CreateEventForm({ onSuccess }: CreateEventFormProps) {
    const createEvent = useCreateEvent();
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            name: '',
            description: '',
            type: 0,
            fromDate: new Date(),
            toDate: new Date(),
            hidden: "1",
        }
    });

    const { getUserId } = useAuth();

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        createEvent.mutate({
            name: input.name,
            description: input.description,
            eventTypeId: input.type,
            fromDate: input.fromDate,
            toDate: input.toDate,
            hidden: Number(input.hidden),
            creator: getUserId()
        }, { 
                onSuccess: (created) => onSuccess(created.eventId)
        });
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

    return(
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset radius="md">
                <TextInput                        
                    label="Navn"
                    required
                    autoFocus
                    key={form.key('name')}
                    {...form.getInputProps('name')}
                />
                <Textarea                        
                    label="Beskrivelse"
                    required
                    autoFocus
                    key={form.key('description')}
                    {...form.getInputProps('description')}
                />
                <NumberInput                        
                    label="Type"
                    required
                    autoFocus
                    key={form.key('type')}
                    {...form.getInputProps('type')}
                />
                <DateTimePicker                       
                    label="Fra"
                    required
                    autoFocus
                    key={form.key('fromDate')}
                    {...form.getInputProps('fromDate')}
                />
                <DateTimePicker                      
                    label="Til"
                    required
                    autoFocus
                    key={form.key('toDate')}
                    {...form.getInputProps('toDate')}
                />
                <Select
                    label="Synlighet"
                    data={priviledges}
                    key={form.key('hidden')}
                    {...form.getInputProps('hidden')}
                />
            </Fieldset>

            <Button type="submit" fullWidth mt="md" radius="md">
                Legg til
            </Button>
        </form>
    )
}
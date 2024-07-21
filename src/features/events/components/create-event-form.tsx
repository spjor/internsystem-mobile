import { useForm } from "@mantine/form";
import useCreateEvent from "../hooks/use-create-event"
import { Textarea, TextInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";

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
            type: '',
            fromDate: new Date(),
            toDate: new Date()
        }
    });

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        createEvent.mutate(
            input, 
            { 
                onSuccess: (event) => onSuccess(event.id)
            }
        );
    }

    return(
        <form onSubmit={form.onSubmit(handleSubmit)}>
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
            <TextInput                        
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
        </form>
    )
}
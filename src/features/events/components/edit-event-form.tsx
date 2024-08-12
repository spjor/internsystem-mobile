import { Button, Fieldset, Textarea, TextInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useEffect } from "react";
import useEvent from "src/features/events/hooks/use-event";
import useUpdateEvent from "src/features/events/hooks/use-update-event";
import PriviledgeSelect from "src/features/priviledge/components/priviledge-select";
import queryClient from "src/lib/react-query";
import Event from "src/types/event"

interface EditEventFormProps {
    eventId: number,
    onSuccess: (event: Event) => void
} 

export default function EditEventForm({ eventId, onSuccess }: EditEventFormProps) {
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            id: eventId,
            name: '',
            description: '',
            eventTypeId: 1,
            fromDate: new Date(),
            toDate: new Date(),
            hidden: 1,

        },
    });
    
    const event = useEvent(eventId);
    const updateEvent = useUpdateEvent();

    useEffect(() => {
        if(event.data) {
            const data = {
                id: event.data.id,
                name: event.data.name,
                description: event.data.description,
                eventTypeId: event.data.eventType,
                fromDate: event.data.fromDate,
                toDate: event.data.toDate,
                hidden: event.data.hidden
            }
            form.setInitialValues(data);
            form.setValues(data);
        }
    }, []);

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        updateEvent.mutate(input, { 
                onSuccess: (event) => {
                    queryClient.invalidateQueries({
                        queryKey: ["events"]
                    })
                    queryClient.invalidateQueries({
                        queryKey: ["event", eventId]
                    })
                    onSuccess(event);
                }
        });
    }

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset legend="Detaljer" radius="md">
                <TextInput                        
                    label="Navn"
                    autoFocus
                    key={form.key('name')}
                    {...form.getInputProps('name')}
                />
                <Textarea                        
                    label="Beskrivelse"
                    autoFocus
                    key={form.key('description')}
                    {...form.getInputProps('description')}
                />
                <DateTimePicker                       
                    label="Fra"
                    valueFormat="DD/MM/YYYY HH:mm"
                    key={form.key('fromDate')}
                    {...form.getInputProps('fromDate')}
                />
                <DateTimePicker                      
                    label="Til"
                    valueFormat="DD/MM/YYYY HH:mm"
                    key={form.key('toDate')}
                    {...form.getInputProps('toDate')}
                />
                <PriviledgeSelect
                    label="Synlighet"
                    key={form.key('hidden')}
                    {...form.getInputProps('hidden')}
                />
            </Fieldset>
            
            <Button type="submit" fullWidth mt="md" radius="md" >
                Lagre
            </Button>
        </form>
    );
}
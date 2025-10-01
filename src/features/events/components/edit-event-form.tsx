import { Button, Fieldset, Textarea, TextInput, Select } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useEvent from "src/features/events/hooks/use-event";
import useUpdateEvent from "src/features/events/hooks/use-update-event";
import { getEventTypes } from "src/features/eventType/service/eventType-service";
import queryClient from "src/lib/react-query";
import Event from "src/types/event";

interface EditEventFormProps {
    eventId: number,
    onSuccess: (event: Event) => void
}

export default function EditEventForm({ eventId, onSuccess }: EditEventFormProps) {
    const [selectedEventType, setSelectedEventType] = useState<string>('');
    
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            id: eventId,
            name: '',
            description: '',
            eventTypeId: 1,
            fromDate: new Date(),
            toDate: new Date(),
        },
        validate: {
            name: (value) => value.trim().length === 0 ? 'Navn er påkrevd' : null,
            eventTypeId: (value) => !value ? 'Arrangementtype er påkrevd' : null,
            fromDate: (value) => {
                if (!value) return 'Starttidspunkt er påkrevd';
                return null;
            },
            toDate: (value, values) => {
                if (!value) return 'Sluttidspunkt er påkrevd';
                if (!values.fromDate) return null; 
                
                if (new Date(value).getTime() <= new Date(values.fromDate).getTime()) {
                    return 'Sluttidspunkt må være etter starttidspunkt';
                }
                
                return null;
            },
        },
        validateInputOnBlur: true,
        validateInputOnChange: false,
    });
   
    const event = useEvent(eventId);
    const updateEvent = useUpdateEvent();
   
    const { data: eventTypes } = useQuery({
        queryKey: ['eventTypes'],
        queryFn: getEventTypes,
    });

    const handleFromDateBlur = () => {
        const fromDate = form.values.fromDate;
        const toDate = form.values.toDate;
        
        if (fromDate && toDate && fromDate >= toDate) {
            const newEndDate = new Date(fromDate.getTime() + 60 * 60 * 1000); 
            form.setFieldValue('toDate', newEndDate);
        }
    };

    useEffect(() => {
        if(event.data && eventTypes) {
            const data = {
                id: event.data.id,
                name: event.data.name,
                description: event.data.description,
                eventTypeId: event.data.eventType,
                fromDate: event.data.fromDate,
                toDate: event.data.toDate,
            }
            form.setInitialValues(data);
            form.setValues(data);
            form.resetDirty(); 
            
            setSelectedEventType(event.data.eventType.toString());
        }
    }, [event.data, eventTypes]);

    if (event.isLoading || !event.data || !eventTypes) {
        return <div>Loading...</div>;
    }

    const handleSubmit = async (input: typeof form.values) => {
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
                    required
                    autoFocus
                    key={form.key('name')}
                    {...form.getInputProps('name')}
                />
                
                <Textarea                        
                    label="Beskrivelse"
                    key={form.key('description')}
                    {...form.getInputProps('description')}
                />
                
                <DateTimePicker                      
                    label="Fra"
                    required
                    valueFormat="DD/MM/YYYY HH:mm"
                    key={form.key('fromDate')}
                    {...form.getInputProps('fromDate')}
                    onBlur={handleFromDateBlur}
                />
                
                <DateTimePicker                      
                    label="Til"
                    required
                    valueFormat="DD/MM/YYYY HH:mm"
                    key={form.key('toDate')}
                    {...form.getInputProps('toDate')}
                    minDate={form.values.fromDate || undefined}
                />
                
                <Select
                    label="Synlighet"
                    required
                    placeholder="Velg arrangementtype"
                    data={eventTypes?.map(t => ({ value: t.id.toString(), label: t.name })) || []}
                    value={selectedEventType}
                    onChange={(value) => {
                        if (value) {
                            setSelectedEventType(value); 
                            form.setFieldValue('eventTypeId', parseInt(value)); 
                        }
                    }}
                    error={form.errors.eventTypeId}
                />
            </Fieldset>
           
            <Button 
                type="submit" 
                fullWidth 
                mt="md" 
                radius="md"
                loading={updateEvent.isPending}
            >
                Lagre
            </Button>
        </form>
    );
}
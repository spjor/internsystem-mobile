import { useForm } from "@mantine/form";
import useCreateEvent from "../hooks/use-create-event"
import { Button, Fieldset, Textarea, TextInput, Select } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import useAuth from "src/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { getEventTemplates } from "src/features/eventTemplate/service/eventTemplate-service";
import { getEventTypes } from "src/features/eventType/service/eventType-service";
import { defaultWindowFor } from "src/util/date-format";

interface CreateEventFormProps {
    onSuccess: (id: number) => void
}

export default function CreateEventForm({ onSuccess }: CreateEventFormProps) {
    const createEvent = useCreateEvent();
    
    const defaultWindow = defaultWindowFor(new Date());
    
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            name: '',
            description: '',
            type: '' as string,
            eventTemplateId: '' as string, 
            fromDate: defaultWindow.from,
            toDate: defaultWindow.to,
        },
        validate: {
            name: (value) => value.trim().length === 0 ? 'Navn er påkrevd' : null,
            type: (value) => value.trim().length === 0 ? 'Arrangementtype er påkrevd' : null,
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
    
    const { data: eventTemplates } = useQuery({
        queryKey: ['eventTemplates'],
        queryFn: getEventTemplates,
    });
    
    const { data: eventTypes } = useQuery({
        queryKey: ['eventTypes'],
        queryFn: getEventTypes, 
    });
    
    const { getUserId } = useAuth();
    
    const handleSubmit = async (input: typeof form.values) => {
        createEvent.mutate({
            name: input.name,
            description: input.description ? input.description : '',
            eventTypeId: parseInt(input.type),
            eventTemplateId: input.eventTemplateId ? parseInt(input.eventTemplateId) : undefined,
            fromDate: input.fromDate,
            toDate: input.toDate,
            creator: getUserId()
        }, {
            onSuccess: (created) => onSuccess(created.eventId)
        });
    }

    const handleTemplateSelect = (templateId: string | null) => {
        if (templateId && eventTemplates) {
            const template = eventTemplates.find(t => t.id === parseInt(templateId));
            if (template) {
                form.setFieldValue('name', template.name);
                if (template.description) {
                    form.setFieldValue('description', template.description);
                }
            }
        }
    };

    const handleFromDateBlur = () => {
        const fromDate = form.values.fromDate;
        const toDate = form.values.toDate;
        
        if (fromDate && toDate && fromDate >= toDate) {
            const newEndDate = new Date(fromDate.getTime() + 60 * 60 * 1000);
            form.setFieldValue('toDate', newEndDate);
        }
    };

    return(
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset radius="md">
                <Select
                    label="Mal (valgfri)"
                    placeholder="Velg mal"
                    data={eventTemplates?.map(t => ({ value: t.id.toString(), label: t.name })) || []}
                    clearable
                    key={form.key('eventTemplateId')}
                    {...form.getInputProps('eventTemplateId')}
                    onChange={(value) => {
                        form.setFieldValue('eventTemplateId', value || '');
                        handleTemplateSelect(value);
                    }}
                />

                <TextInput                        
                    label="Navn"
                    required
                    autoFocus
                    key={form.key('name')}
                    {...form.getInputProps('name')}
                />
                
                <Textarea                        
                    label="Beskrivelse"
                    placeholder="Skriv en beskrivelse av arrangementet dersom nødvendig"
                    required={false}
                    withAsterisk={false}
                    key={form.key('description')}
                    {...form.getInputProps('description')}
                />
                
                <Select
                    label="Synlighet"
                    required
                    placeholder="Velg arrangementtype"
                    data={eventTypes?.map(t => ({ value: t.id.toString(), label: t.name })) || []}
                    key={form.key('type')}
                    {...form.getInputProps('type')}
                />
                
                <DateTimePicker                      
                    label="Fra"
                    required
                    valueFormat="DD/MM/YYYY HH:mm"
                    key={form.key('fromDate')}
                    {...form.getInputProps('fromDate')}
                    onBlur={handleFromDateBlur}
                    minDate={new Date()}
                />
                
                <DateTimePicker                      
                    label="Til"
                    required
                    valueFormat="DD/MM/YYYY HH:mm"
                    key={form.key('toDate')}
                    {...form.getInputProps('toDate')}
                    minDate={form.values.fromDate || new Date()}
                />
            </Fieldset>
            
            <Button 
                type="submit" 
                fullWidth 
                mt="md" 
                radius="md"
                loading={createEvent.isPending}
            >
                Legg til
            </Button>
        </form>
    )
}
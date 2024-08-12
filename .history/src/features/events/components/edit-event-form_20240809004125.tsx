import { Button, Center, Fieldset, Group, NumberInput, Textarea, TextInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useEffect } from "react";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import useEvent from "src/features/events/hooks/use-event";
import useUpdateEvent from "src/features/events/hooks/use-update-event";
import PriviledgeSelect from "src/features/priviledge/components/priviledge-select";
import RoleSelect from "src/features/roles/components/role-select";
import Event from "src/types/event"
import EventShift from "src/types/event-shift";
import {formatISO} from "date-fns";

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
            type: '',
            fromDate: new Date(),
            toDate: new Date(),
            hidden: 1,
            shifts: [] as EventShift[],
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
                type: event.data.type,
                fromDate: event.data.fromDate,
                toDate: event.data.toDate,
                hidden: 1,
                shifts: event.data.shifts
            }
            form.setInitialValues(data);
            form.setValues(data);
        }
    }, []);

    const shiftsFields = form.getValues().shifts.map((item, index) => (
        <Group>
            <RoleSelect
                label="Rolle"
                searchable
                key={form.key(`shifts.${index}.role`)}
                {...form.getInputProps(`shifts.${index}.role`)}
            />
            <DateTimePicker                   
                label="Fra"
                w={70}
                valueFormat="HH:mm"
                key={form.key(`shifts.${index}.from`)}
                {...form.getInputProps(`shifts.${index}.from`)}
            />
            <DateTimePicker              
                label="Til"
                w={70}
                valueFormat="HH:mm"
                key={form.key(`shifts.${index}.to`)}
                {...form.getInputProps(`shifts.${index}.to`)}
            />
            <NumberInput
                w={70}
                label="Antall"
                key={form.key(`shifts.${index}.amount`)}
                {...form.getInputProps(`shifts.${index}.amount`)}
            />
            
            <IconDeleteButton onClick={() => form.removeListItem("shifts", index)} mt="lg" />
        </Group>
    ));

    const insertShiftListItem = () => {
        form.insertListItem("shifts", { 
            from: event.data?.fromDate,
            to: event.data?.toDate,
            amount: 1
        })
    }

    const handleSubmit = async (input: typeof form.values) => {
        const payload = {
            name: input.name,
            description: input.description,
            fromDate: formatISO(input.fromDate),
            toDate: formatISO(input.toDate),
            hidden: input.hidden,
            eventAttendances: input.shifts.map(shift => ({
                eventId: input.id,
                role: shift.roleId,
                from: formatISO(shift.from),  // Ensure the date format is correct
                to: formatISO(shift.to),      // Ensure the date format is correct
                userPhone: null,              // If userPhone is not required, set it to null
                userName: null,               // If userName is not required, set it to null
                roleDescription: null         // Assuming roleDescription can also be null
            })),
        };
        updateEvent.mutate(input, { 
                onSuccess: (event) => onSuccess(event)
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
                <TextInput                        
                    label="Navn"
                    autoFocus
                    key={form.key('name')}
                    {...form.getInputProps('name')}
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
            
            <Fieldset legend="Skift" miw={540}>
                {shiftsFields}
                <Center>
                    <Button size="sm" mt="lg" onClick={insertShiftListItem}>
                        Legg til skift 
                    </Button>
                </Center>
            </Fieldset>
            
            <Button type="submit" fullWidth mt="md" radius="md" >
                Lagre
            </Button>
        </form>
    );
}
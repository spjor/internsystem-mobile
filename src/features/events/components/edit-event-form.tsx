import { Button, Center, Fieldset, Group, NumberInput, Select, Textarea, TextInput } from "@mantine/core";
import { DateTimePicker, TimeInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import dayjs from "dayjs";
import { useEffect } from "react";
import IconDeleteButton from "src/components/buttons/IconDeleteButton";
import useEvent from "src/features/events/hooks/use-event";

interface EditEventFormProps {
    eventId: number,
    onSuccess?: () => void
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
            shifts: [] as { role: string, from: Date, to: Date, amount: Date, id?: string  }[],
        }
    });

    const event = useEvent(eventId);

    useEffect(() => {
        if(event.data) {
            const data = {
                id: event.data.id,
                name: event.data.name,
                description: event.data.description,
                type: event.data.type,
                fromDate: event.data.fromDate,
                toDate: event.data.toDate,
                shifts: []
            }
            form.setInitialValues(data);
            form.setValues(data);
        }
    }, []);
   

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        onSuccess && onSuccess();
    }

    const roles = [
        { value: "1", label: "idk (frontend test data)" },
        { value: "2", label: "evi (mer test data)" }
    ]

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

    const insertShiftListItem = () => {
        form.insertListItem("shifts", { 
            from: dayjs(event.data?.fromDate).format("HH:mm"),
            to: dayjs(event.data?.toDate).format("HH:mm"),
            amount: 1
        })
    }

    const shiftsFields = form.getValues().shifts.map((item, index) => (
        <Group>
            <Select
                label="Rolle"
                data={roles}
                withScrollArea={false}
                searchable
                key={form.key(`shifts.${index}.role`)}
                {...form.getInputProps(`shifts.${index}.role`)}
            />
            <TimeInput                    
                label="Fra"
                key={form.key(`shifts.${index}.from`)}
                {...form.getInputProps(`shifts.${index}.from`)}
            />
            <TimeInput                 
                label="Til"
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
                <NumberInput                        
                    label="Type"
                    autoFocus
                    key={form.key('type')}
                    {...form.getInputProps('type')}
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
                <Select
                    label="Synlighet"
                    data={priviledges}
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
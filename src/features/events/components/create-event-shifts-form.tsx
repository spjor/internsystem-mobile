import { Button, Fieldset, NumberInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import RoleSelect from "src/features/roles/components/role-select";
import { DateTimePicker } from "@mantine/dates";
import useCreateEventShifts from "src/features/events/hooks/use-create-shift";

interface CreateEventShiftFormProps {
    eventId: number,
    initialFromDate: Date,
    initialToDate: Date,
    onSuccess?: () => void
}

export default function CreateEventShiftForm({ eventId, initialFromDate, initialToDate, onSuccess }: CreateEventShiftFormProps) {
    const form = useForm({
        initialValues: {
            role: 1,
            fromDate: initialFromDate,
            toDate: initialToDate,
            amount: 1
        }
    });
    
    const createShifts = useCreateEventShifts();

    
    const handleSubmit = (input: typeof form.values) => {

        const fromDate = new Date(input.fromDate);
        const toDate = new Date(input.toDate);
        
        // Adjust for timezone offset to maintain the time the user selected
        const adjustedFromDate = new Date(fromDate.getTime() - fromDate.getTimezoneOffset() * 60000);
        const adjustedToDate = new Date(toDate.getTime() - toDate.getTimezoneOffset() * 60000);
        
        const data = {
            eventId: eventId,
            role: input.role,
            fromDate: adjustedFromDate,
            toDate: adjustedToDate,
            amount: input.amount
        }

        createShifts.mutate(data, {
            onSuccess: onSuccess
        });
    } 

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset>
                <RoleSelect 
                    label={"Rolle"} 
                    key={form.key("role")}
                    {...form.getInputProps("role")}
                />
                <DateTimePicker
                    label={"Fra"} 
                    key={form.key("fromDate")}
                    {...form.getInputProps("fromDate")}
                />
                <DateTimePicker
                    label={"Til"} 
                    key={form.key("toDate")}
                    {...form.getInputProps("toDate")}
                />
                <NumberInput
                    label={"Antall"} 
                    key={form.key("amount")}
                    {...form.getInputProps("amount")}
                />
            </Fieldset>
            <Button type="submit">Legg til</Button>
        </form>
    );
}
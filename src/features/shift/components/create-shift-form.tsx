import { useForm } from "@mantine/form";
import useCreateShift from "../hooks/use-create-shift"
import { Button, Fieldset, NumberInput, Textarea, TextInput } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import useAuth from "src/hooks/use-auth";

interface CreateShiftFormProps {
    onSuccess: (id: number) => void
}

export default function CreateShiftForm({ onSuccess }: CreateShiftFormProps) {
    const createShift = useCreateShift();
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            event: '',
            role: '',
            phone: '',
            fromDate: new Date(),
            toDate: new Date(),
            amount: '',
        }
    });

    const { getUserId } = useAuth();

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        createShift.mutate({
                amount: input.amount,
                event: input.event,
                fromDate: input.fromDate,
                role: input.role,
                toDate: input.fromDate,
                user_phone: getUserId(),
                shiftId: 0
            },
            {
                onSuccess: (created) => onSuccess(created.shiftId)
            });
    }

    return(
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset variant="filled">
                <TextInput
                    label="Event"
                    required
                    autoFocus
                    key={form.key('event')}
                    {...form.getInputProps('event')}
                />
                <Textarea
                    label="Rolle"
                    required
                    autoFocus
                    key={form.key('role')}
                    {...form.getInputProps('role')}
                />
                <NumberInput
                    label="Telefon"
                    required
                    autoFocus
                    key={form.key('phone')}
                    {...form.getInputProps('phone')}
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
                <NumberInput
                    label="Antall"
                    required
                    autoFocus
                    key={form.key('amount')}
                    {...form.getInputProps('amount')}
                />
            </Fieldset>

            <Button type="submit" fullWidth mt="md" radius="md">
                Legg til
            </Button>
        </form>
    )
}
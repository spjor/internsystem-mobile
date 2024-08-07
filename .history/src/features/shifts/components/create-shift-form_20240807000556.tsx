import { useForm } from "@mantine/form";
import useCreateShift from "../hooks/use-create-shift";
import { Button, Fieldset, NumberInput, Select } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import useAuth from "src/hooks/use-auth";
import useEvents from "src/features/events/hooks/use-events";
import useRoles from "src/features/roles/hooks/use-roles";

interface CreateShiftFormProps {
    onSuccess: (id: number) => void;
}

export default function CreateShiftForm({ onSuccess }: CreateShiftFormProps) {
    const createShift = useCreateShift();
    const { data: eventsData, isLoading: isLoadingEvents } = useEvents();
    const { data: rolesData, isLoading: isLoadingRoles } = useRoles();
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
        console.log(input);

        createShift.mutate({
                amount: input.amount,
                event: input.event,
                fromDate: input.fromDate,
                role: input.role,
                toDate: input.toDate,
                user_phone: getUserId(),
                shiftId: 0
            },
            {
                onSuccess: (created) => onSuccess(created.shiftId)
            });
    };

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset variant="filled">
                <Select
                    label="Velg arrangement"
                    key={form.key('event')}
                    {...form.getInputProps('event')}
                    data={eventsData?.map(event => ({ value: String(event.id), label: event.name })) || []}
                    disabled={isLoadingEvents}
                />
                <Select
                    label="Rolle"
                    key={form.key('role')}
                    {...form.getInputProps('role')}
                    data={rolesData?.map(role => ({ value: String(role.roleId), label: role.description })) || []}
                    disabled={isLoadingRoles}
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

            <Button type="submit" fullWidth mt="sm" radius="md">
                Legg til
            </Button>
        </form>
    );
}

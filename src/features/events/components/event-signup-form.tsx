import { Button, Stack, Text, Title } from "@mantine/core";
import useEvent from "../hooks/use-event";
import { toTimeIntervalString } from "src/util/date-format";
import useEventSignUp from "../hooks/use-signup-event";
import useAuth from "src/hooks/use-auth";
import { useForm } from "@mantine/form";
import RoleSelect from "src/features/roles/components/role-select";

interface EventSignUpFormProps {
    eventId: number,
    onSuccess: () => void
}

export default function EventSignUpForm({ eventId, onSuccess }: EventSignUpFormProps) { 
    const { data } = useEvent(eventId);
    const signUp = useEventSignUp();
    const { getUserId } = useAuth();

    const form = useForm({
        initialValues: {
            role: 1,
        }
    })

    const handleSubmit = (input: typeof form.values) => {
        signUp.mutate({
            userPhone: getUserId(),
            eventId: eventId,
            role: input.role,
        }, {
            onSuccess: onSuccess
        })
    };
    
    return (
        <Stack gap="xs">
            <Title order={3}>
                {data ? data.name : "?"}
            </Title>
            <Text>Beskrivelse: {data?.description}</Text>
            <Text>Type: {data?.eventType}</Text>
            <Text>Dato: {`${data?.fromDate.getDate()}/${data?.fromDate.getMonth()}/${data?.fromDate.getFullYear()}`}</Text>
            <Text>Tidspunkt: {data ? toTimeIntervalString(data.fromDate, data.toDate) : "?"}</Text>

            <form onSubmit={form.onSubmit(handleSubmit)}>
                <RoleSelect 
                    label="Rolle" 
                    key={form.key("role")}
                    {...form.getInputProps("role")}
                />
                
                <Button type="submit">
                    Meld på vakt
                </Button>
            </form>

        </Stack>
    );
}
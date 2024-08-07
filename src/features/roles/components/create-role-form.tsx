import { useForm } from "@mantine/form";
import useCreateRole from "../hooks/use-create-role";
import { Button, Fieldset, TextInput } from "@mantine/core";

interface CreateRoleFormProps {
    onSuccess: (id: number) => void;
}

export default function CreateRoleForm({ onSuccess }: CreateRoleFormProps) {
    const createRole = useCreateRole();
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            description: '',
            shiftRequirement: '',
            extraPoints: '',
            shiftWeight: '',
        }
    });

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input);

        createRole.mutate({
                description: String(input.description),
                shiftRequirement: parseInt(input.shiftRequirement),
                extraPoints: input.extraPoints ? parseInt(input.extraPoints) : 0,
                shiftWeight: parseInt(input.shiftWeight)
            },
            {
                onSuccess: (created) => onSuccess(created.roleId)
            });
    };

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset variant="filled">
                <TextInput
                    label="Beskrivelse"
                    required
                    key={form.key('description')}
                    {...form.getInputProps('description')}
                />
                <TextInput
                    label="Skiftkrav"
                    required
                    key={form.key('shiftRequirement')}
                    {...form.getInputProps('shiftRequirement')}
                />
                <TextInput
                    label="Ekstrapoeng"
                    key={form.key('extraPoints')}
                    {...form.getInputProps('extraPoints')}
                />
                <TextInput
                    label="Skiftvekt"
                    required
                    key={form.key('shiftWeight')}
                    {...form.getInputProps('shiftWeight')}
                />
            </Fieldset>

            <Button type="submit" fullWidth mt="sm" radius="md" style={{ width: '370px' }}>
                Legg til
            </Button>
        </form>
    );
}

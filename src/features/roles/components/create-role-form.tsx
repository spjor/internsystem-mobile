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
        },
        validate: {
            description: (value) => (!value ? 'Beskrivelse er påkrevd' : null),
            shiftRequirement: (value) => {
                if (!value) return 'Skiftkrav er påkrevd';
                if (isNaN(Number(value))) return 'Må være et tall';
                return null;
            },
            shiftWeight: (value) => {
                if (!value) return 'Skiftvekt er påkrevd';
                if (isNaN(Number(value))) return 'Må være et tall';
                return null;
            }
        }
    });

    const handleSubmit = async (input: typeof form.values) => {
        createRole.mutate({
                description: String(input.description),
                shiftRequirement: parseInt(input.shiftRequirement),
                extraPoints: input.extraPoints ? parseInt(input.extraPoints) : 0,
                shiftWeight: parseFloat(input.shiftWeight) 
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
                    placeholder="F.eks. Bartender, Avakt, Husband"
                    required
                    key={form.key('description')}
                    {...form.getInputProps('description')}
                />
                <TextInput
                    label="Skiftkrav"
                    required
                    type="number"
                    key={form.key('shiftRequirement')}
                    {...form.getInputProps('shiftRequirement')}
                />
                <TextInput
                    label="Skiftvekt"
                    placeholder="F.eks. 0.5 eller 1.0"
                    required
                    type="number"
                    step="0.01"
                    key={form.key('shiftWeight')}
                    {...form.getInputProps('shiftWeight')}
                />
            </Fieldset>
            <Button type="submit" fullWidth mt="sm" radius="md" style={{ width: '370px' }}>
                Legg til rolle
            </Button>
        </form>
    );
}

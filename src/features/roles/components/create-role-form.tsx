import { useForm } from "@mantine/form";
import useCreateRole from "../hooks/use-create-role"
import { Button, Fieldset, TextInput } from "@mantine/core";


interface CreateRoleFormProps {
    onSuccess: (id: number) => void
}

export default function CreateRoleForm({ onSuccess }: CreateRoleFormProps) {
    const createRole = useCreateRole();
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            roleId: '',
            navn: '',
            arbeidskrav: '',
            vekting: '',
        }
    });

    //const { getUserId } = useAuth();

    const handleSubmit = async (input: typeof form.values) => {
        console.log(input)

        createRole.mutate({
                roleId: parseInt(input.roleId),
                navn: String(input.navn),
                arbeidskrav: parseInt(input.arbeidskrav),
                vekting: parseInt(input.vekting)
            },
            {
                onSuccess: (created) => onSuccess(created.RoleId)
            });
    }



    return(
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Fieldset variant="filled">
                <TextInput
                    label="Velg navn til rolle"
                    required
                    key={form.key('navn')}
                    {...form.getInputProps('navn')}
                />
                <TextInput
                    label="Sett et ikon"
                    key={form.key('ikon')}
                    {...form.getInputProps('ikon')}
                />
                <TextInput
                    label="Arbeidskrav"
                    key={form.key('arbeidskrav')}
                    {...form.getInputProps('arbeidskrav')}
                />
                <TextInput
                    label="Vekting"
                    required
                    autoFocus
                    key={form.key('vekting')}
                    {...form.getInputProps('vekting')}
                />
            </Fieldset>

            <Button type="submit" fullWidth mt="sm" radius="md" style={{ width: '370px' }}>
                Legg til
            </Button>
        </form>
    )
}
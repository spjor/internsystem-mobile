import { useState } from "react";
import Shift from "src/types/shift";
import useUpdateEventShift from "../hooks/use-update-event-shift";
import UserSelect from "src/features/users/components/user-select";
import { Button, Stack } from "@mantine/core";
import RoleSelect from "src/features/roles/components/role-select";

interface EditShiftFormProps {
    shift: Shift
    onSuccess?: () => void
}

export default function EditShiftForm({ shift, onSuccess }: EditShiftFormProps) {
    const updateShift = useUpdateEventShift();

    const [role, setRole] = useState(shift.role);
    const [user, setUser] = useState(shift.userPhone);

    const handleSubmit = () => {
        shift.userPhone = user;
        shift.role = role;
        console.log(user);
        console.log(role)
        updateShift.mutate(shift,
            {
                onSuccess: onSuccess
            }
        )
    }

    return (
        <Stack>
            <RoleSelect
                label="Rolle"
                value={role}
                onChange={(val) => setRole(val)}
            />
            <UserSelect
                label="Person"
                searchable
                clearable
                value={user}
                onChange={(val) => setUser(val ? val : undefined)}
                filter={(val) => val.roles.map(r => r.roleId).includes(shift.role)}
            />
            <Button onClick={handleSubmit}>Lagre</Button>  
        </Stack>
    )

}
import { useState } from "react";
import Shift from "src/types/shift";
import useUpdateEventShift from "../hooks/use-update-event-shift";
import UserSelect from "src/features/users/components/user-select";
import { Button, Stack } from "@mantine/core";

interface EditShiftFormProps {
    shift: Shift
    onSuccess?: () => void
}

export default function EditShiftForm({ shift, onSuccess }: EditShiftFormProps) {
    const updateShift = useUpdateEventShift();

    const [user, setUser] = useState(shift.userPhone);

    const handleSubmit = () => {
        shift.userPhone = user;

        updateShift.mutate(shift,
            {
                onSuccess: onSuccess
            }
        )
    }

    return (
        <Stack>
            <UserSelect
                label="Person"
                value={shift.userPhone}
                onChange={(val) => setUser(val)}
                filter={(val) => val.roles.map(r => r.roleId).includes(shift.role)}
            />
            <Button onClick={handleSubmit}>Lagre</Button>  
        </Stack>
    )

}
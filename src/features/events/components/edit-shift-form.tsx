import { useState } from "react";
import { Button, Stack, Alert, Text } from "@mantine/core";
import Shift from "src/types/shift";
import useUpdateEventShift from "../hooks/use-update-shift";
import UserSelect from "src/features/users/components/user-select";
import RoleSelect from "src/features/roles/components/role-select";
import { checkShiftAvailability } from "src/features/shifts/services/shift-service";

interface EditShiftFormProps {
  shift: Shift;
  onSuccess?: () => void;
}

export default function EditShiftForm({ shift, onSuccess }: EditShiftFormProps) {
  const updateShift = useUpdateEventShift();
  const [role, setRole] = useState(shift.role);
  const [user, setUser] = useState<string | undefined>(shift.userPhone);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [canAssign, setCanAssign] = useState(true);
  const [checking, setChecking] = useState(false);
  const [availabilityMsg, setAvailabilityMsg] = useState<string | null>(null);

  const runAvailabilityCheck = async (nextUser?: string) => {
    if (!nextUser) {
      setCanAssign(true);
      setAvailabilityMsg(null);
      return;
    }


    if (nextUser === shift.userPhone) {
      setCanAssign(true);
      setAvailabilityMsg(null);
      return;
    }

    try {
      setChecking(true);
      const res = await checkShiftAvailability(
        shift.id,
        nextUser,
        shift.eventId
      );
      setCanAssign(res.canAssign);
      setAvailabilityMsg(res.canAssign ? null : res.message);
    } catch {
      setCanAssign(true);
      setAvailabilityMsg(null);
    } finally {
      setChecking(false);
    }
  };

  const handleSubmit = () => {
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!canAssign) {
      setErrorMessage(
        availabilityMsg ||
          "Denne personen er allerede påmeldt et annet skift for dette arrangementet"
      );
      return;
    }

    const updatedShift = { ...shift, userPhone: user, role };

    updateShift.mutate(updatedShift, {
      onSuccess: () => {
        setSuccessMessage("Skiftet ble oppdatert!");
        setTimeout(() => onSuccess?.(), 1200);
      },
      onError: (err: any) => {
        if (
          (typeof err === "number" && err === 409) ||
          (err as any)?.status === 409
        ) {
          setErrorMessage(
            "Denne personen er allerede påmeldt et annet skift for dette arrangementet"
          );
          return;
        }
        setErrorMessage(
          (err as any)?.message ||
            "Kunne ikke oppdatere skiftet. Vennligst prøv igjen."
        );
      },
    });
  };

  return (
    <Stack>
      {errorMessage && (
        <Alert color="yellow" withCloseButton onClose={() => setErrorMessage(null)}>
          <Text size="sm">{errorMessage}</Text>
        </Alert>
      )}

      {successMessage && (
        <Alert color="green">
          <Text size="sm">{successMessage}</Text>
        </Alert>
      )}

      {availabilityMsg && (
        <Alert color="yellow">
          <Text size="sm">{availabilityMsg}</Text>
        </Alert>
      )}

      <RoleSelect
        label="Rolle"
        value={role}
        onChange={(val) => {
          setRole(val);
          setErrorMessage(null);
        }}
      />

      <UserSelect
        label="Person"
        searchable
        clearable
        value={user}
        onChange={(val) => {
          const next = val || undefined;
          setUser(next);
          setErrorMessage(null);
          void runAvailabilityCheck(next);
        }}
        filter={(val) => val.roles.map((r) => r.roleId).includes(role)}
      />

      <Button
        onClick={handleSubmit}
        loading={updateShift.isPending || checking}
        disabled={updateShift.isPending || checking || !canAssign}
      >
        Lagre
      </Button>
    </Stack>
  );
}

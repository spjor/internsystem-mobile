import { useState } from 'react';
import { Modal, Button, TextInput, NumberInput } from '@mantine/core';
import { Role } from 'src/types/role'; 

interface RoleModalProps {
  opened: boolean;
  onClose: () => void;
  role: Role;
  onSave: (updatedRole: Role) => void;
}

function RoleModal({ opened, onClose, role, onSave }: RoleModalProps) {
  const [description, setDescription] = useState<string>(role.description);
  const [shiftRequirement, setShiftRequirement] = useState<number>(role.shiftRequirement);
  const [extraPoints, setExtraPoints] = useState<number>(role.extraPoints ?? 0);
  const [shiftWeight, setShiftWeight] = useState<number>(role.shiftWeight);

  const handleSubmit = () => {
    onSave({ ...role, description, shiftRequirement, extraPoints, shiftWeight });
    onClose();
  };

  return (
    <Modal opened={opened} onClose={onClose} title="Edit Role">
      <TextInput
        label="Description"
        value={description}
        onChange={(event) => setDescription(event.currentTarget.value)}
      />
      <NumberInput
        label="Shift Requirement"
        value={shiftRequirement}
        onChange={(value) => setShiftRequirement(Number(value))}
      />
      <NumberInput
        label="Extra Points"
        value={extraPoints}
        onChange={(value) => setExtraPoints(Number(value))}
      />
      <NumberInput
        label="Shift Weight"
        value={shiftWeight}
        onChange={(value) => setShiftWeight(Number(value))}
      />
      <Button onClick={handleSubmit}>Save</Button>
    </Modal>
  );
}

export default RoleModal;

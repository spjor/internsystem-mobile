import { useState } from 'react';
import { Modal, Button, TextInput, NumberInput, Stack, Space } from '@mantine/core';
import { Role } from 'src/types/role';
import { RoleModalProps } from 'src/types/role';

function RoleModal({ opened, onClose, role, onSave }: RoleModalProps) {
  const [description, setDescription] = useState(role.description);
  const [shiftRequirement, setShiftRequirement] = useState<number>(role.shiftRequirement);
  const [extraPoints, setExtraPoints] = useState<number>(role.extraPoints ?? 0);
  const [shiftWeight, setShiftWeight] = useState<number>(role.shiftWeight);

  const handleSubmit = () => {
    onSave({ ...role, description, shiftRequirement, extraPoints, shiftWeight });
    onClose();
  };

  return (
    <Modal opened={opened} onClose={onClose} title="Edit Role" centered>
      <Stack>
        <TextInput
          label="Description"
          value={description}
          onChange={(event) => setDescription(event.currentTarget.value)}
          required
        />
        <NumberInput
          label="Shift Requirement"
          value={shiftRequirement}
          onChange={(value) => setShiftRequirement(value ? Number(value) : 0)}
          required
        />
        <NumberInput
          label="Extra Points"
          value={extraPoints}
          onChange={(value) => setExtraPoints(value ? Number(value) : 0)}
          required
        />
        <NumberInput
          label="Shift Weight"
          value={shiftWeight}
          onChange={(value) => setShiftWeight(value ? Number(value) : 0)}
          required
        />
        <Space h="md" />
        <Button onClick={handleSubmit} fullWidth>Save</Button>
      </Stack>
    </Modal>
  );
}

export default RoleModal;

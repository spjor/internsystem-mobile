import { useState } from 'react';
import { Modal, Button, TextInput, NumberInput } from '@mantine/core';
import { RoleModalProps } from 'src/types/role';

function RoleModal({ opened, onClose, role, onSave }) {
  const [description, setDescription] = useState(role.description);
  const [shiftRequirement, setShiftRequirement] = useState(role.shiftRequirement);
  const [extraPoints, setExtraPoints] = useState(role.extraPoints || 0);
  const [shiftWeight, setShiftWeight] = useState(role.shiftWeight);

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
        onChange={(value) => setShiftRequirement(value)}
      />
      <NumberInput
        label="Extra Points"
        value={extraPoints}
        onChange={(value) => setExtraPoints(value)}
      />
      <NumberInput
        label="Shift Weight"
        value={shiftWeight}
        onChange={(value) => setShiftWeight(value)}
      />
      <Button onClick={handleSubmit}>Save</Button>
    </Modal>
  );
}

export default RoleModal;

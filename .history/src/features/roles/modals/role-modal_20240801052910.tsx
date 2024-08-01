import { useState } from 'react';
import { Modal, Button, TextInput, NumberInput, Grid, Group, Text } from '@mantine/core';
import { Role } from 'src/types/role';

interface RoleModalProps {
  opened: boolean;
  onClose: () => void;
  role: Role;
  onSave: (role: Role) => void;
}

function RoleModal({ opened, onClose, role, onSave }: RoleModalProps) {
  const [description, setDescription] = useState(role.description);
  const [shiftRequirement, setShiftRequirement] = useState<number | undefined>(role.shiftRequirement);
  const [extraPoints, setExtraPoints] = useState<number | undefined>(role.extraPoints);
  const [shiftWeight, setShiftWeight] = useState<number | undefined>(role.shiftWeight);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onSave({ ...role, description, shiftRequirement, extraPoints, shiftWeight });
    onClose();
  };

  return (
    <Modal opened={opened} onClose={onClose} title="Edit Role" centered>
      <Grid>
        <Grid.Col span={4}>
          <Text style={{ fontWeight: 500 }}>Description</Text>
        </Grid.Col>
        <Grid.Col span={8}>
          {isEditing ? (
            <TextInput
              value={description}
              onChange={(event) => setDescription(event.currentTarget.value)}
              autoFocus
            />
          ) : (
            <Text onClick={() => setIsEditing(true)}>{description || "Click to edit"}</Text>
          )}
        </Grid.Col>

        <Grid.Col span={4}>
          <Text style={{ fontWeight: 500 }}>Shift Requirement</Text>
        </Grid.Col>
        <Grid.Col span={8}>
          <NumberInput
            value={shiftRequirement}
            onChange={(value) => setShiftRequirement(value)}
            min={0}
          />
        </Grid.Col>

        <Grid.Col span={4}>
          <Text style={{ fontWeight: 500 }}>Extra Points</Text>
        </Grid.Col>
        <Grid.Col span={8}>
          <NumberInput
            value={extraPoints}
            onChange={(value) => setExtraPoints(value)}
            min={0}
          />
        </Grid.Col>

        <Grid.Col span={4}>
          <Text style={{ fontWeight: 500 }}>Shift Weight</Text>
        </Grid.Col>
        <Grid.Col span={8}>
          <NumberInput
            value={shiftWeight}
            onChange={(value) => setShiftWeight(value)}
            min={0}
          />
        </Grid.Col>

        <Grid.Col span={12}>
          <Group position="center">
            <Button onClick={handleSave} style={{ marginTop: '20px' }}>Save</Button>
          </Group>
        </Grid.Col>
      </Grid>
    </Modal>
  );
}

export default RoleModal;

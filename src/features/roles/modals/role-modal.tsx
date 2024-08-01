import { useState, useEffect } from 'react';
import { Modal, Button, TextInput, NumberInput, Grid, Group, Text } from '@mantine/core';
import { updateRole } from '../services/role-service';
import { Role, RoleModalProps } from 'src/types/role';

function RoleModal({ opened, onClose, role, onSave }: RoleModalProps) {
  const [description, setDescription] = useState(role.description);
  const [shiftRequirement, setShiftRequirement] = useState<number>(role.shiftRequirement);
  const [extraPoints, setExtraPoints] = useState<number>(role.extraPoints ?? 0);
  const [shiftWeight, setShiftWeight] = useState<number>(role.shiftWeight);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setDescription(role.description);
    setShiftRequirement(role.shiftRequirement);
    setExtraPoints(role.extraPoints ?? 0);
    setShiftWeight(role.shiftWeight);
  }, [role]);

  const handleSave = async () => {
    const updatedRole = { ...role, description, shiftRequirement, extraPoints, shiftWeight };
    await updateRole(role.roleId, updatedRole); 
    onSave(updatedRole);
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
              required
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
            required
            onChange={(value) => setShiftRequirement(value as number)}
            min={0}
          />
        </Grid.Col>

        <Grid.Col span={4}>
          <Text style={{ fontWeight: 500 }}>Extra Points</Text>
        </Grid.Col>
        <Grid.Col span={8}>
          <NumberInput
            value={extraPoints}
            onChange={(value) => setExtraPoints(value as number)}
            min={0}
          />
        </Grid.Col>

        <Grid.Col span={4}>
          <Text style={{ fontWeight: 500 }}>Shift Weight</Text>
        </Grid.Col>
        <Grid.Col span={8}>
          <NumberInput
            value={shiftWeight}
            required
            onChange={(value) => setShiftWeight(value as number)}
            min={0}
          />
        </Grid.Col>

        <Grid.Col span={12}>
          <Group align="center" style={{ marginTop: '20px' }}>
            <Button onClick={handleSave}>Save</Button>
          </Group>
        </Grid.Col>
      </Grid>
    </Modal>
  );
}

export default RoleModal;

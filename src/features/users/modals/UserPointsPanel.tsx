import { Button, Textarea, Stack, Group, NumberInput } from '@mantine/core';
import { useState } from 'react';
import { updateUserPoints } from '../services/user-service';  
import useAuth from 'src/hooks/use-auth';  

interface UserPointsEditPanelProps {
  user: { phone: string; points: number };
  onSave: () => void;  
}

const UserPointsEditPanel: React.FC<UserPointsEditPanelProps> = ({ user, onSave }) => {
  const { getUserId } = useAuth();  
  const [newPoints, setNewPoints] = useState<number>(user.points);  
  const [pointsChangeReason, setPointsChangeReason] = useState<string>('');  

  const handlePointsChange = async () => {
    try {
     
      await updateUserPoints(user.phone, newPoints, pointsChangeReason, getUserId());

      onSave();  
    } catch (error) {
      console.error('Error changing points:', error);
    }
  };

  return (
    <Stack gap="md">
      <NumberInput
        label="New Points"
        value={newPoints}
        onChange={(value) => setNewPoints(Number(value || 0))}  
        min={0}
      />

      <Textarea
        label="Reason for Points Change"
        value={pointsChangeReason}
        onChange={(e) => setPointsChangeReason(e.currentTarget.value)}
        placeholder="Enter reason for points change"
        required
      />

      <Group justify="right">
        <Button color="red" onClick={handlePointsChange}>Save Points</Button>
      </Group>
    </Stack>
  );
};

export default UserPointsEditPanel;

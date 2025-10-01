import { Button, Textarea, Stack, Group, NumberInput } from '@mantine/core';
import { useState } from 'react';
import { updateUserPoints } from '../services/user-service';  
import useAuth from 'src/hooks/use-auth';
import { toast } from 'react-toastify';

interface UserPointsEditPanelProps {
  user: { phone: string; points: number };
  onSave: () => void;  
}

const UserPointsEditPanel: React.FC<UserPointsEditPanelProps> = ({ user, onSave }) => {
  const { getUserId } = useAuth();  
  const [newPoints, setNewPoints] = useState<number>(user.points);  
  const [pointsChangeReason, setPointsChangeReason] = useState<string>('');  

  const handlePointsChange = async () => {
    if (!pointsChangeReason.trim()) {
      toast.error('Vennligst oppgi en grunn for poengendringen');
      return;
    }

    try {
      await updateUserPoints(user.phone, newPoints, pointsChangeReason, getUserId());
      toast.success('Poeng oppdatert!');
      onSave();  
    } catch (error) {
      console.error('Feil ved endring av poeng:', error);
      toast.error('Kunne ikke oppdatere poeng. Vennligst prøv igjen.');
    }
  };

  return (
    <Stack gap="md">
      <NumberInput
        label="Nye poeng"
        value={newPoints}
        onChange={(value) => setNewPoints(Number(value || 0))}  
        min={0}
      />
      <Textarea
        label="Grunn for poengendring"
        value={pointsChangeReason}
        onChange={(e) => setPointsChangeReason(e.currentTarget.value)}
        placeholder="Skriv inn grunn for poengendring"
        required
      />
      <Group justify="right">
        <Button color="red" onClick={handlePointsChange}>
          Lagre poeng
        </Button>
      </Group>
    </Stack>
  );
};

export default UserPointsEditPanel;
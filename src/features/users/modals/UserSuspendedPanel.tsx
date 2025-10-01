import { Button, Textarea, Stack, Group, Text } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { useState } from 'react';
import { suspendUser } from '../services/user-service';
import useAuth from 'src/hooks/use-auth';
import { toast } from 'react-toastify';

interface User {
  phone: string;
}

interface UserSuspendPanelProps {
  user: User;
  onSave: () => void;
}

const UserSuspendPanel: React.FC<UserSuspendPanelProps> = ({ user, onSave }) => {
  const { getUserId } = useAuth();
  const [suspendedDate, setSuspendedDate] = useState<Date | null>(new Date());
  const [suspensionReason, setSuspensionReason] = useState<string>('');

  const handleSuspend = async () => {
    if (!suspensionReason.trim()) {
      toast.error('Vennligst oppgi en grunn for suspendering');
      return;
    }

    try {
      const formattedSuspendedDate = suspendedDate ? suspendedDate.toISOString() : null;
      await suspendUser(user.phone, {
        suspendedDate: formattedSuspendedDate,
        suspensionReason,
        suspendedByPhone: getUserId()
      });
      toast.success('Bruker suspendert!');
      onSave();
    } catch (error) {
      console.error('Feil ved suspendering av bruker:', error);
      toast.error('Kunne ikke suspendere bruker. Vennligst prøv igjen.');
    }
  };

  return (
    <Stack gap="md">
      <Text size="sm" style={{ marginBottom: 6 }}>
        Dato for suspendering
      </Text>
      <DatePicker
        value={suspendedDate}
        onChange={setSuspendedDate}
        allowDeselect
      />
      <Textarea
        label="Grunn for suspendering"
        value={suspensionReason}
        onChange={(e) => setSuspensionReason(e.currentTarget.value)}
        placeholder="Skriv inn grunn for suspendering"
        required
      />
      <Group justify="right">
        <Button color="red" onClick={handleSuspend}>
          Suspender bruker
        </Button>
      </Group>
    </Stack>
  );
};

export default UserSuspendPanel;
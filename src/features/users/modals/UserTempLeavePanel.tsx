import { Button, Textarea, Stack, Group } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { useState } from 'react';
import { markUserTempleave } from '../services/user-service'; 
import useAuth from 'src/hooks/use-auth';

interface User {
  phone: string;
}

interface UserTempleavePanelProps {
  user: User;
  onSave: () => void;
}

const UserTempleavePanel: React.FC<UserTempleavePanelProps> = ({ user, onSave }) => {
  const { getUserId } = useAuth();  // Get the logged-in user's phone number
  const [templeaveDate, setTempleaveDate] = useState<Date | null>(new Date());
  const [templeaveText, setTempleaveReason] = useState<string>(''); 

  const handleTempleave = async () => {
    try {
      // Convert the date to ISO string or null
      const formattedTempleaveDate = templeaveDate ? templeaveDate.toISOString() : null;

      // Call the API to mark the user on temporary leave and include the logged-in user's phone number
      await markUserTempleave(user.phone, {
        templeaveDate: formattedTempleaveDate,
        templeaveText,
        templeaveByPhone: getUserId()  // Get the logged-in user's phone
      });

      onSave(); // Trigger a save callback (refresh or close panel, etc.)
    } catch (error) {
      console.error('Error marking user on temporary leave:', error);
    }
  };

  return (
    <Stack gap="md">
      <DatePicker
        value={templeaveDate}
        onChange={setTempleaveDate}
        allowDeselect
      />

      <Textarea
        label="Temporary Leave Reason"
        value={templeaveText}
        onChange={(e) => setTempleaveReason(e.currentTarget.value)}
        placeholder="Enter reason for temporary leave"
      />

      <Group justify="right">
        <Button color="red" onClick={handleTempleave}>Mark Temporary Leave</Button>
      </Group>
    </Stack>
  );
};

export default UserTempleavePanel;

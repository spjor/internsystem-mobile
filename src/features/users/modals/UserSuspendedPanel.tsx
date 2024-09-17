import { Button, Textarea, Stack, Group } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { useState } from 'react';
import { suspendUser } from '../services/user-service';
import useAuth from 'src/hooks/use-auth';

interface User {
  phone: string;
}

interface UserSuspendPanelProps {
  user: User;
  onSave: () => void;
}

const UserSuspendPanel: React.FC<UserSuspendPanelProps> = ({ user, onSave }) => {
  const { getUserId } = useAuth();  // Get the phone number of the logged-in user
  const [suspendedDate, setSuspendedDate] = useState<Date | null>(new Date());
  const [suspensionReason, setSuspensionReason] = useState<string>(''); 

  const handleSuspend = async () => {
    try {
      // Convert the date to ISO string or null
      const formattedSuspendedDate = suspendedDate ? suspendedDate.toISOString() : null;

      // Call the API to suspend the user and include the logged-in user's phone number
      await suspendUser(user.phone, {
        suspendedDate: formattedSuspendedDate,
        suspensionReason,
        suspendedByPhone: getUserId()  // Get the logged-in user's phone
      });

      onSave(); // Trigger a save callback (refresh or close panel, etc.)
    } catch (error) {
      console.error('Error suspending user:', error);
    }
  };

  return (
    <Stack gap="md">
      <DatePicker
        value={suspendedDate}
        onChange={setSuspendedDate}
        allowDeselect
      />

      <Textarea
        label="Suspension Reason"
        value={suspensionReason}
        onChange={(e) => setSuspensionReason(e.currentTarget.value)}
        placeholder="Enter reason for suspension"
      />

      <Group justify="right">
        <Button color="red" onClick={handleSuspend}>Suspend User</Button>
      </Group>
    </Stack>
  );
};

export default UserSuspendPanel;

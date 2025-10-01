import { Button, Textarea, Stack, Group, InputWrapper } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { useState } from 'react';
import { markUserTempleave } from '../services/user-service';
import useAuth from 'src/hooks/use-auth';
import { toast } from 'react-toastify';

interface User {
  phone: string;
}

interface UserTempleavePanelProps {
  user: User;
  onSave: () => void;
}

const UserTempleavePanel: React.FC<UserTempleavePanelProps> = ({ user, onSave }) => {
  const { getUserId } = useAuth();
  const [templeaveDate, setTempleaveDate] = useState<Date | null>(new Date());
  const [templeaveText, setTempleaveReason] = useState<string>('');

  const handleTempleave = async () => {
    if (!templeaveText.trim()) {
      toast.error('Vennligst oppgi en grunn for midlertidig permisjon');
      return;
    }

    try {
      const formattedTempleaveDate = templeaveDate ? templeaveDate.toISOString() : null;
      await markUserTempleave(user.phone, {
        templeaveDate: formattedTempleaveDate,
        templeaveText,
        templeaveByPhone: getUserId()
      });
      toast.success('Midlertidig permisjon registrert!');
      onSave();
    } catch (error) {
      console.error('Feil ved registrering av midlertidig permisjon:', error);
      toast.error('Kunne ikke registrere midlertidig permisjon. Vennligst prøv igjen.');
    }
  };

  return (
    <Stack gap="md">
      <InputWrapper label="Dato for permisjon">
        <DatePicker
          value={templeaveDate}
          onChange={setTempleaveDate}
          allowDeselect
        />
      </InputWrapper>
      <Textarea
        label="Grunn for midlertidig permisjon"
        value={templeaveText}
        onChange={(e) => setTempleaveReason(e.currentTarget.value)}
        placeholder="Skriv inn grunn for midlertidig permisjon"
        required
      />
      <Group justify="right">
        <Button color="red" onClick={handleTempleave}>
          Registrer permisjon
        </Button>
      </Group>
    </Stack>
  );
};

export default UserTempleavePanel;
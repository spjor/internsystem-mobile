import { Table, Loader, Center, Text } from '@mantine/core';
import { getUserEventAttendances, unassignUserFromShift } from '../services/user-service';
import { useEffect, useState } from 'react';
import { EventAttendance } from 'src/types/eventAttendance';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';
import { toast } from 'react-toastify';

interface UserEventPanelProps {
  userId: string;
  onAttendanceDeleted?: () => void;
}

const UserEventPanel: React.FC<UserEventPanelProps> = ({ userId, onAttendanceDeleted }) => {
  const [eventAttendances, setEventAttendances] = useState<EventAttendance[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      const attendances = await getUserEventAttendances(userId);
      setEventAttendances(attendances);
      setError(false);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setEventAttendances([]);
      } else {
        console.error('Feil ved henting av vakter:', err.message);
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  const handleDeleteAttendance = async (attendanceId: number) => {
    try {
      await unassignUserFromShift(attendanceId);
      toast.success('Bruker fjernet fra vakt!');
      await fetchData();
      
      if (onAttendanceDeleted) {
        onAttendanceDeleted();
      }
    } catch (error) {
      console.error('Kunne ikke fjerne bruker fra vakt:', error);
      toast.error('Kunne ikke fjerne bruker fra vakt. Vennligst prøv igjen.');
    }
  };

  if (loading) {
    return <Center><Loader /></Center>;
  }

  if (error) {
    return <Text c="red">Feil ved henting av vakter.</Text>;
  }

  if (eventAttendances.length === 0) {
    return <Text c="dimmed">Denne brukeren har ingen vakter ennå.</Text>;
  }

  return (
    <>
      <Table striped highlightOnHover mt="md">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Arrangement</Table.Th>
            <Table.Th>Dato</Table.Th>
            <Table.Th>Tid</Table.Th>
            <Table.Th>Rolle</Table.Th>
            <Table.Th>Handlinger</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {eventAttendances.map((attendance) => (
            <Table.Tr key={attendance.id}>
              <Table.Td>{attendance.name || 'Ikke tilgjengelig'}</Table.Td>
              <Table.Td>{attendance.date || 'Ikke tilgjengelig'}</Table.Td>
              <Table.Td>{attendance.timeInterval || 'Ikke tilgjengelig'}</Table.Td>
              <Table.Td>{attendance.roleName || 'Ikke tilgjengelig'}</Table.Td>
              <Table.Td>
                <IconDeleteButton
                  onClick={() => handleDeleteAttendance(attendance.id)}
                />
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </>
  );
};

export default UserEventPanel;
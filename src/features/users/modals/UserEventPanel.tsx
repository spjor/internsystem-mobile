import { Table, Loader, Center, Text } from '@mantine/core';
import { getUserEventAttendances } from '../services/user-service';
import { useEffect, useState } from 'react';
import { EventAttendance } from 'src/types/eventAttendance'; 

interface UserEventPanelProps {
  userId: string; 
}

const UserEventPanel: React.FC<UserEventPanelProps> = ({ userId }) => {
  const [eventAttendances, setEventAttendances] = useState<EventAttendance[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false); // New error state to handle errors

  useEffect(() => {
    const fetchData = async () => {
      try {
        const attendances = await getUserEventAttendances(userId);
        setEventAttendances(attendances);
        setError(false); // Clear error if successful
      } catch (err: any) {
        if (err.response?.status === 404) {
          setEventAttendances([]); // Treat 404 as no events found
        } else {
          console.error('Error fetching event attendances:', err.message);
          setError(true); // Set error state on other errors
        }
      } finally {
        setLoading(false); // Stop loading after fetching data
      }
    };

    fetchData();
  }, [userId]);

  if (loading) {
    return <Center><Loader /></Center>;
  }

  if (error) {
    return <Text color="red">Error fetching event attendances.</Text>;
  }

  if (eventAttendances.length === 0) {
    return <Text color="gray">This user has not attended any events yet.</Text>; // Show message if no attendances
  }

  return (
    <>
      <Text>Event Attendances</Text>
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Event</Table.Th>
            <Table.Th>Date</Table.Th>
            <Table.Th>Time</Table.Th>
            <Table.Th>Role</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {eventAttendances.map((attendance, index) => (
            <Table.Tr key={index}>
              <Table.Td>{attendance.name || 'N/A'}</Table.Td>
              <Table.Td>{attendance.date || 'N/A'}</Table.Td>
              <Table.Td>{attendance.timeInterval || 'N/A'}</Table.Td>
              <Table.Td>{attendance.roleName || 'N/A'}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </>
  );
};

export default UserEventPanel;

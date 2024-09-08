import { useState, useEffect } from 'react';
import { Stack, Modal, Button, TextInput, Select, NumberInput, Group, Text, Table, Loader, Center, Tabs } from '@mantine/core';
import { updateUserPhone, deleteUser, getUserEventAttendances, updateUserRole, updateUserInfo } from '../services/user-service';
import { EventAttendance } from 'src/types/eventAttendance';
import { UserModalProps } from 'src/types/userModalProps';
import { toDateString, toTimeIntervalString } from 'src/util/date-format';
import { getRole, getAllRole } from 'src/features/roles/services/role-service';

function UserModal({ opened, onClose, user, onSave }: UserModalProps) {
  const [activeTab, setActiveTab] = useState('info');  
  const [name, setName] = useState<string>(user.name);
  const [phone, setPhone] = useState<string>(user.phone);
  const [email, setEmail] = useState<string>(user.email);
  const [birthday, setBirthday] = useState<string>(user.ssn);
  const [privilege, setPrivilege] = useState<number>(user.priveledge);  
  const [points, setPoints] = useState<number>(user.points || 0);
  const [eventAttendances, setEventAttendances] = useState<EventAttendance[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [role, setRole] = useState<number>(user.roles.length > 0 ? user.roles[0].roleId : 0);
  const [availableRoles, setAvailableRoles] = useState<{ value: string, label: string }[]>([]);

  useEffect(() => {
    setName(user.name);
    setPhone(user.phone);
    setEmail(user.email);
    setBirthday(user.ssn);
    setPrivilege(user.priveledge);  
    setPoints(user.points || 0);
    setRole(user.roles.length > 0 ? user.roles[0].roleId : 0);

    if (opened) {
      setEventAttendances([]);
      setLoadingEvents(true);
      fetchEventAttendancesAndRoles();
      fetchAvailableRoles();
    }
  }, [user, opened]);

  const fetchEventAttendancesAndRoles = async () => {
    try {
      const attendancesData = await getUserEventAttendances(user.phone);
      const formattedData = await Promise.all(attendancesData.map(async (attendance: EventAttendance) => {
        const roleName = await fetchRoleName(attendance.roleId);
        return {
          ...attendance,
          date: toDateString(new Date(attendance.fromDate)),
          timeInterval: toTimeIntervalString(new Date(attendance.fromDate), new Date(attendance.toDate)),
          roleName: roleName || 'N/A'
        };
      }));

      setEventAttendances(formattedData);
    } catch (error) {
      console.error('Error fetching event attendances and roles:', error);
    } finally {
      setLoadingEvents(false);
    }
  };

  const fetchRoleName = async (roleId: number): Promise<string> => {
    try {
      const role = await getRole(roleId);
      return role.description;
    } catch (error) {
      console.error('Error fetching role:', error);
      return 'N/A';
    }
  };

  const fetchAvailableRoles = async () => {
    try {
      const roles = await getAllRole();
     
      setAvailableRoles(roles.map(role => ({ value: role.roleId.toString(), label: role.description })));
    } catch (error) {
      console.error('Error fetching available roles:', error);
    }
  };

  const handleSave = async () => {
    try {
    
      await updateUserInfo(user.phone, {
        name,
        email,
        ssn: birthday,
        priviledge: privilege,  
        points
      });

      // Update phone if it's different
      if (phone !== user.phone) await updateUserPhone(user.phone, phone);
      
      // Update role if it's different
      if (role !== user.roles[0]?.roleId) {
        await updateUserRole(user.phone, role);
      }

      onSave();
    } catch (error) {
      console.error('Error updating user:', error);
    } finally {
      onClose(); 
    }
  };

  const handleDelete = async () => {
    try {
      await deleteUser(user.phone);
      onSave();
    } catch (error) {
      console.error('Error deleting user:', error);
    } finally {
      onClose();
    }
  };

  return (
    <Modal opened={opened} onClose={onClose} title="User Details" centered>
      <Tabs value={activeTab} onChange={setActiveTab}>  {/* Tabs at the top */}
        <Tabs.List>
          <Tabs.Tab value="info">Info</Tabs.Tab>
          <Tabs.Tab value="edit">Edit</Tabs.Tab>
        </Tabs.List>

        {/* Info Section */}
        <Tabs.Panel value="info" pt="xs">
          <div>
            <Text><strong>Name:</strong> {name}</Text>
            <Text><strong>Phone:</strong> {phone}</Text>
            <Text><strong>Email:</strong> {email}</Text>
            <Text><strong>Birthday:</strong> {birthday}</Text>
            <Text><strong>Privilege:</strong> {privilege}</Text>
            <Text><strong>Points:</strong> {points}</Text>
            <Text><strong>Role:</strong> {user.roles.length > 0 ? user.roles[0].description : 'N/A'}</Text>
          </div>
          <div style={{ marginTop: '20px' }}>
            <Text>Event Attendances</Text>
            {loadingEvents ? (
              <Center><Loader /></Center>
            ) : (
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
            )}
          </div>
        </Tabs.Panel>

        {/* Edit Section */}
        <Tabs.Panel value="edit" pt="xs">
          <Stack gap="sm">
            <TextInput label="Name" value={name} onChange={(e) => setName(e.currentTarget.value)} />
            <TextInput label="Phone" value={phone} onChange={(e) => setPhone(e.currentTarget.value)} />
            <TextInput label="Email" value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
            <TextInput label="Birthday" value={birthday} onChange={(e) => setBirthday(e.currentTarget.value)} />
            <Select
              label="Privilege"
              value={privilege.toString()}  
              onChange={(value) => setPrivilege(parseInt(value as string))}  
              data={[
                { value: '1', label: 'Ordinær' }, 
                { value: '2', label: 'Ansvarsvakt' }, 
                { value: '3', label: 'Superbruker' }
              ]}
            />
            <NumberInput label="Points" value={points} onChange={(value) => setPoints(value as number)} min={0} />
            <Select
              label="Roles"
              value={role.toString()}  
              onChange={(value) => setRole(parseInt(value as string))} 
              data={availableRoles}
              searchable
              nothingFoundMessage="No options"
              clearable
              placeholder="Select role"
            />
          </Stack>

          <Group align="right" mt="md">
            <Button color="red" onClick={handleDelete}>Delete User</Button>
            <Button onClick={handleSave}>Save</Button>
          </Group>
        </Tabs.Panel>
      </Tabs>
    </Modal>
  );
}

export default UserModal;

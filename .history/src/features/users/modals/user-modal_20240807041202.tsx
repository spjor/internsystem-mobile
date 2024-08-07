import { useState, useEffect } from 'react';
import { Modal, Button, TextInput, Select, NumberInput, Group, Text, Table, Loader, Center } from '@mantine/core';
import { updateUserEmail, updateUserBirthday, updateUserPhone, deleteUser, getUserEventAttendances, updateUserRoles } from '../services/user-service';
import { EventAttendance } from 'src/types/eventAttendance';
import { UserModalProps } from 'src/types/userModalProps';
import { toDateString, toTimeIntervalString } from 'src/util/date-format';
import { getRole, getAllRole } from 'src/features/roles/services/role-service';

function UserModal({ opened, onClose, user, onSave }: UserModalProps) {
  const [name, setName] = useState<string>(user.name);
  const [phone, setPhone] = useState<string>(user.phone);
  const [email, setEmail] = useState<string>(user.email);
  const [birthday, setBirthday] = useState<string>(user.ssn);
  const [privilege, setPrivilege] = useState<string>(user.priveledge.toString());
  const [points, setPoints] = useState<number>(user.points || 0);
  const [eventAttendances, setEventAttendances] = useState<EventAttendance[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [roles, setRoles] = useState<string[]>(user.roles.map(role => role.roleId.toString()));
  const [availableRoles, setAvailableRoles] = useState<{ value: string, label: string }[]>([]);

  useEffect(() => {
    setName(user.name);
    setPhone(user.phone);
    setEmail(user.email);
    setBirthday(user.ssn);
    setPrivilege(user.priveledge.toString());
    setPoints(user.points || 0);
    setRoles(user.roles.map(role => role.roleId.toString()));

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
      if (phone !== user.phone) await updateUserPhone(user.phone, phone);
      if (email !== user.email) await updateUserEmail(user.phone, email);
      if (birthday !== user.ssn) await updateUserBirthday(user.phone, birthday);
      const roleIds = roles.map(role => parseInt(role, 10));
      if (roleIds.join(',') !== user.roles.map(role => role.roleId).join(',')) await updateUserRoles(user.phone, roleIds);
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
    <Modal opened={opened} onClose={onClose} title="Edit User" centered>
      <div>
        <Text>Name</Text>
        <TextInput value={name} onChange={(e) => setName(e.currentTarget.value)} />
      </div>
      <div>
        <Text>Phone</Text>
        <TextInput value={phone} onChange={(e) => setPhone(e.currentTarget.value)} />
      </div>
      <div>
        <Text>Email</Text>
        <TextInput value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
      </div>
      <div>
        <Text>Birthday</Text>
        <TextInput value={birthday} onChange={(e) => setBirthday(e.currentTarget.value)} />
      </div>
      <div>
        <Text>Privilege</Text>
        <Select value={privilege} onChange={(value) => setPrivilege(value as string)} data={['SuperUser', 'User', 'Admin']} />
      </div>
      <div>
        <Text>Points</Text>
        <NumberInput value={points} onChange={(value) => setPoints(value as number)} min={0} />
      </div>
      <div>
        <Text>Roles</Text>
        <Select
          value={roles}
          onChange={(values) => setRoles(values as string[])}
          data={availableRoles}
          searchable
          nothingFound="No options"
          clearable
          placeholder="Select roles"
          multiple
        />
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

      <Group align="right" mt="md">
        <Button color="red" onClick={handleDelete}>Delete User</Button>
        <Button onClick={handleSave}>Save</Button>
      </Group>
    </Modal>
  );
}

export default UserModal;

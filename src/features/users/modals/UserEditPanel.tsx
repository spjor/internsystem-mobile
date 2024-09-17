import { Stack, TextInput, Select, MultiSelect, Button, Group, NumberInput } from '@mantine/core';
import { updateUserPhone, updateUserRoles, updateUserInfo, unsuspendUser, removeTemporaryLeave } from '../services/user-service';
import { useEffect, useState } from 'react';
import { getAllRole } from 'src/features/roles/services/role-service';
import User from 'src/types/user';

interface UserEditPanelProps {
  user: User;
  onSave: () => void;
  onClose: () => void;
}

const UserEditPanel: React.FC<UserEditPanelProps> = ({ user, onSave, onClose }) => {
  const [name, setName] = useState<string>(user.name);
  const [phone, setPhone] = useState<string>(user.phone);
  const [email, setEmail] = useState<string>(user.email);
  const [birthday, setBirthday] = useState<string>(user.ssn);
  const [privilege, setPrivilege] = useState<number>(user.priveledge);
  const [shiftRequirement, setShiftRequirement] = useState<number>(user.shiftRequirement); // Add state for ShiftRequirement
  const [selectedRoles, setSelectedRoles] = useState<string[]>(user.roles.map(role => role.roleId.toString()));
  const [availableRoles, setAvailableRoles] = useState<{ value: string, label: string }[]>([]);

  useEffect(() => {
    fetchAvailableRoles();
  }, [user]);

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
      await updateUserInfo(user.phone, { name, email, ssn: birthday, priviledge: privilege, shiftRequirement }); // Include ShiftRequirement
      if (phone !== user.phone) await updateUserPhone(user.phone, phone);
      const updatedRoles = selectedRoles.map(roleId => parseInt(roleId, 10));
      await updateUserRoles(user.phone, updatedRoles);
      onSave();
    } catch (error) {
      console.error('Error updating user:', error);
    } finally {
      onClose();
    }
  };

  const handleUnsuspend = async () => {
    try {
      await unsuspendUser(user.phone); 
      onSave();
    } catch (error) {
      console.error('Error unsuspending user:', error);
    }
  };
  
  const handleRemoveTemporaryLeave = async () => {
    try {
      await removeTemporaryLeave(user.phone); 
      onSave();
    } catch (error) {
      console.error('Error removing temporary leave:', error);
    }
  };

  return (
    <Stack gap="sm">
      <TextInput label="Name" value={name} onChange={(e) => setName(e.currentTarget.value)} />
      <TextInput label="Phone" value={phone} onChange={(e) => setPhone(e.currentTarget.value)} />
      <TextInput label="Email" value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
      <TextInput label="Birthday" value={birthday} onChange={(e) => setBirthday(e.currentTarget.value)} />
      <Select
        label="Privilege"
        value={privilege.toString()}
        onChange={(value) => setPrivilege(parseInt(value as string, 10))} 
        data={[
          { value: '1', label: 'Ordinær' },
          { value: '2', label: 'Ansvarsvakt' },
          { value: '3', label: 'Superbruker' }
        ]}
      />
      {/* Add the ShiftRequirement input */}
      <NumberInput
        label="Shift Requirement"
        value={shiftRequirement}
        onChange={(value) => setShiftRequirement(Number(value ?? 0))} // Handle null values
        min={0}
      />
      <MultiSelect
        label="Roles"
        data={availableRoles}
        value={selectedRoles}
        onChange={setSelectedRoles}
        placeholder="Select roles"
        searchable
        nothingFoundMessage="No options"
      />

      <Group justify="right" mt="md">
        <Button onClick={handleSave} color="red">Save</Button>
        
        {user.suspended && (
          <Button color="red" onClick={handleUnsuspend}>
            Unsuspend User
          </Button>
        )}
        {user.temporaryleave && (
          <Button color="red" onClick={handleRemoveTemporaryLeave}>
            Remove Temporary Leave
          </Button>
        )}
        
        <Button color="red" onClick={onClose}>Cancel</Button>
      </Group>
    </Stack>
  );
};

export default UserEditPanel;

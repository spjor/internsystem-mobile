import React, { useState, useEffect } from 'react';
import { Modal, Button, TextInput, Select, NumberInput, Group, Text } from '@mantine/core';
import User from 'src/types/user';
import { updateUserEmail, updateUserBirthday, updateUserPhone, deleteUser } from '../services/user-service';

interface UserModalProps {
  opened: boolean;
  onClose: () => void;
  user: User;
  onSave: () => void; 
}

function UserModal({ opened, onClose, user, onSave }: UserModalProps) {
  const [name, setName] = useState<string>(user.name);
  const [phone, setPhone] = useState<string>(user.phone);
  const [email, setEmail] = useState<string>(user.email);
  const [birthday, setBirthday] = useState<string>(user.ssn); 
  const [privilege, setPrivilege] = useState<string>(user.priveledge.toString());
  const [points, setPoints] = useState<number>(user.points || 0);

  useEffect(() => {
    setName(user.name);
    setPhone(user.phone);
    setEmail(user.email);
    setBirthday(user.ssn); 
    setPrivilege(user.priveledge.toString());
    setPoints(user.points || 0);
  }, [user]);

  const handleSave = async () => {
    try {
      if (phone !== user.phone) await updateUserPhone(user.phone, phone);
      if (email !== user.email) await updateUserEmail(user.phone, email);
      if (birthday !== user.ssn) await updateUserBirthday(user.phone, birthday);
      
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
      <Group align="right" mt="md">
        <Button color = "red" onClick={handleSave}>Save</Button>
        <Button color="red" onClick={handleDelete}>Delete User</Button>
      </Group>
    </Modal>
  );
}

export default UserModal;

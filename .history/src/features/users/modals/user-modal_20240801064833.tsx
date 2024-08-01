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
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [privilege, setPrivilege] = useState(user.priveledge);
  const [points, setPoints] = useState(user.points || 0); 

  useEffect(() => {
    setName(user.name);
    setPhone(user.phone);
    setEmail(user.email);
    setPrivilege(user.priveledge);
    setPoints(user.points || 0);
  }, [user]);

  const handleSave = async () => {
    try {
      if (phone !== user.phone) await updateUserPhone(user.phone, phone);
      if (email !== user.email) await updateUserEmail(user.phone, email);
      // Add other update calls as needed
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
        <Text>Privilege</Text>
        <Select value={privilege} onChange={setPrivilege} data={['SuperUser', 'User', 'Admin']} />
      </div>
      <div>
        <Text>Points</Text>
        <NumberInput value={points} onChange={(value) => setPoints(value || 0)} min={0} />
      </div>
      <Group position="right" mt="md">
        <Button color="red" onClick={handleDelete}>Delete User</Button>
        <Button onClick={handleSave}>Save</Button>
      </Group>
    </Modal>
  );
}

export default UserModal;

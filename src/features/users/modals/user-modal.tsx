import { Modal, Tabs } from '@mantine/core';
import { UserModalProps } from 'src/types/userModalProps';
import UserInfoPanel from './UserInfoPanel';
import UserEditPanel from './UserEditPanel';
import { useState, useEffect } from 'react';
import UserSuspendPanel from './UserSuspendedPanel';
import UserTempleavePanel from './UserTempLeavePanel';
import UserPointsEditPanel from './UserPointsPanel';
import useAuth from 'src/hooks/use-auth';
import { getAllUsers, getCurrentUser } from '../services/user-service';
import User from 'src/types/user';

function UserModal({ opened, onClose, user, onSave }: UserModalProps) {
  const [activeTab, setActiveTab] = useState<string | null>('info');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const auth = useAuth();

  useEffect(() => {
    if (opened) {
      loadUserData();
    }
  }, [opened]);

  const loadUserData = async () => {
    try {
      const currentUserPhone = auth.getUserId();
      if (!currentUserPhone) return;
     
      const [currentUserData, allUsersData] = await Promise.all([
        getCurrentUser(currentUserPhone),
        getAllUsers()
      ]);
     
      setCurrentUser(currentUserData);
      setAllUsers(allUsersData);
    } catch (error) {
      console.error('Feil ved lasting av brukerdata:', error);
    }
  };

  const handleSave = () => {
    loadUserData();
    onSave();
  };

  const [refreshedUser, setRefreshedUser] = useState<User>(user);

  useEffect(() => {
    setRefreshedUser(user);
  }, [user]);

  const handleRefresh = async () => {
    try {
      const updatedUser = await getCurrentUser(user.phone);
      setRefreshedUser(updatedUser);

    } catch (error) {
      console.error('Feil ved oppdatering av bruker:', error);
    }
  };

 
  return (
    <Modal opened={opened} onClose={onClose} title="Brukerdetaljer" centered size="lg">
      <Tabs value={activeTab} onChange={setActiveTab}>
        <Tabs.List>
          <Tabs.Tab value="info">Info</Tabs.Tab>
          <Tabs.Tab value="edit">Rediger</Tabs.Tab>
          <Tabs.Tab value="suspend">Suspender</Tabs.Tab>
          <Tabs.Tab value="templeave">Midlertidig permisjon</Tabs.Tab>
          <Tabs.Tab value="points">Rediger poeng</Tabs.Tab>
        </Tabs.List>
       
        <Tabs.Panel value="info" pt="xs">
          <UserInfoPanel user={refreshedUser} onRefresh={handleRefresh} />
        </Tabs.Panel>
       
        <Tabs.Panel value="edit" pt="xs">
          {currentUser && allUsers.length > 0 ? (
            <UserEditPanel
              user={user}
              currentUser={currentUser}
              allUsers={allUsers}
              onSave={handleSave}
              onClose={onClose}
            />
          ) : (
            <div>Laster...</div>
          )}
        </Tabs.Panel>
       
        <Tabs.Panel value="suspend" pt="xs">
          <UserSuspendPanel user={user} onSave={onSave} />
        </Tabs.Panel>
       
        <Tabs.Panel value="templeave" pt="xs">
          <UserTempleavePanel user={user} onSave={onSave} />
        </Tabs.Panel>
       
        <Tabs.Panel value="points" pt="xs">
          <UserPointsEditPanel user={user} onSave={onSave} />
        </Tabs.Panel>
      </Tabs>
    </Modal>
  );
}

export default UserModal;
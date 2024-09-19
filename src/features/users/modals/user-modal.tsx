import { Modal, Tabs } from '@mantine/core';
import { UserModalProps } from 'src/types/userModalProps';
import UserInfoPanel from './UserInfoPanel';
import UserEditPanel from './UserEditPanel';
import { useState } from 'react';
import UserSuspendPanel from './UserSuspendedPanel';
import UserTempleavePanel from './UserTempLeavePanel';
import UserPointsEditPanel from './UserPointsPanel';

function UserModal({ opened, onClose, user, onSave }: UserModalProps) {
  const [activeTab, setActiveTab] = useState<string>('info');

  // Ensure the Tabs `onChange` updates the state with the correct string
  const handleTabChange = (value: string | null) => {
    if (value !== null)  {
        setActiveTab(value); 
    }
      //setActiveTab(value);
  };

 
  return (
    <Modal opened={opened} onClose={onClose} title="User Details" centered>
      <Tabs value={activeTab} onChange={handleTabChange}>
        <Tabs.List>
          <Tabs.Tab value="info">Info</Tabs.Tab>
          <Tabs.Tab value="edit">Edit</Tabs.Tab>
          <Tabs.Tab value="suspend">Suspend</Tabs.Tab>
          <Tabs.Tab value="templeave">Temporary Leave</Tabs.Tab>
          <Tabs.Tab value="points">Points Edit</Tabs.Tab> {/* New Tab for Points Edit */}
        </Tabs.List>

        {/* Separate components for each panel */}
        <Tabs.Panel value="info" pt="xs">
          <UserInfoPanel user={user}/>
        </Tabs.Panel>

        <Tabs.Panel value="edit" pt="xs">
          <UserEditPanel user={user} onSave={onSave} onClose={onClose}/>
        </Tabs.Panel>

        <Tabs.Panel value="suspend" pt="xs">
          <UserSuspendPanel user={user} onSave={onSave}/>
        </Tabs.Panel>

        <Tabs.Panel value="templeave" pt="xs">
          <UserTempleavePanel user={user} onSave={onSave}/>
        </Tabs.Panel>

        <Tabs.Panel value="points" pt="xs">  {/* New Points Edit Tab Panel */}
          <UserPointsEditPanel user={user} onSave={onSave}/>
        </Tabs.Panel>

      </Tabs>
    </Modal>
  );
}

export default UserModal;

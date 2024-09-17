import { Text } from '@mantine/core';
import UserEventTable from './UserEventPanel';
import User from 'src/types/user';

interface UserInfoPanelProps {
  user: User;
}

const UserInfoPanel: React.FC<UserInfoPanelProps> = ({ user }) => {
  return (
    <div>
      <Text><strong>Name:</strong> {user.name}</Text>
      <Text><strong>Phone:</strong> {user.phone}</Text>
      <Text><strong>Email:</strong> {user.email}</Text>
      <Text><strong>Birthday:</strong> {user.ssn}</Text>
      <Text><strong>Privilege:</strong> {user.priveledge}</Text>
      <Text><strong>Points:</strong> {user.points}</Text>
      <Text><strong>Roles:</strong> {user.roles.map(role => role.description).join(', ') || 'N/A'}</Text>
      
      <UserEventTable userId={user.phone} />
    </div>
  );
}

export default UserInfoPanel;

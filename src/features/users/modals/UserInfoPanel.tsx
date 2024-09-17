import { useEffect, useState } from 'react';
import { Text } from '@mantine/core';
import UserEventTable from './UserEventPanel';
import User from 'src/types/user';
import { getCurrentUser } from '../services/user-service';
import { formatBirthday } from 'src/util/date-format'; 

interface UserInfoPanelProps {
  user: User;
}

const extractPhoneFromLog = (log: string): string | null => {
  const match = log.match(/(?:Suspended by|accorded by|changed by) (\d{8})/i); 
  return match ? match[1] : null; 
};

// Function to get privilege label based on number
const getPrivilegeLabel = (privilege: number): string => {
  switch (privilege) {
    case 1:
      return 'Ordinær';
    case 2:
      return 'Ansvarsvakt';
    case 3:
      return 'Superbruker';
    default:
      return 'N/A';
  }
};

const UserInfoPanel: React.FC<UserInfoPanelProps> = ({ user }) => {
  const [miniLog, setMiniLog] = useState<string[]>([]);

  const processLogs = async (logs: string[]) => {
    const processedLogs = await Promise.all(
      logs.map(async (log) => {
        const phone = extractPhoneFromLog(log); 
        if (phone) {
          try {
            const userData = await getCurrentUser(phone);
            if (userData && userData.name) {
              return log.replace(phone, userData.name);
            }
          } catch (error) {
            console.error('Error fetching user details:', error);
          }
        }
        return log; 
      })
    );

    setMiniLog(processedLogs); 
  };

  useEffect(() => {
    const logs: string[] = [];

    if (user.suspended && user.suspendedText) {
      logs.push(`${user.suspendedText}`);
    }

    if (user.temporaryleave && user.templeaveText) {
      logs.push(`${user.templeaveText}`);
    }

    if (user.pointsChangeText) {
      logs.push(`${user.pointsChangeText}`);
    }

    processLogs(logs);
  }, [user]);

  return (
    <div>
      <Text><strong>Name:</strong> {user.name}</Text>
      <Text><strong>Phone:</strong> {user.phone}</Text>
      <Text><strong>Email:</strong> {user.email}</Text>
      {/* Apply the formatBirthday function */}
      <Text><strong>Birthday:</strong> {formatBirthday(user.ssn)}</Text>
      <Text><strong>Privilege:</strong> {getPrivilegeLabel(user.priveledge)}</Text>
      <Text><strong>Points:</strong> {user.points}</Text>
      <Text><strong>Roles:</strong> {user.roles.map(role => role.description).join(', ') || 'N/A'}</Text>

      {/* Mini Log */}
      {miniLog.length > 0 && (
        <div>
          <Text><strong>Log:</strong></Text>
          {miniLog.map((log, index) => (
            <Text key={index}>&bull; {log}</Text>
          ))}
        </div>
      )}

      <UserEventTable userId={user.phone} />
    </div>
  );
}

export default UserInfoPanel;

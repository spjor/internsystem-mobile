import { useEffect, useState } from 'react';
import { Divider, Text } from '@mantine/core';
import UserEventTable from './UserEventPanel';
import User from 'src/types/user';
import { getCurrentUser } from '../services/user-service';
import { formatBirthday } from 'src/util/date-format';

interface UserInfoPanelProps {
  user: User;
  onRefresh?: () => void;
}

const extractPhoneFromLog = (log: string): string | null => {
  const match = log.match(/(?:Suspended by|accorded by|changed by) (\d{8})/i);
  return match ? match[1] : null;
};

const getPrivilegeLabel = (privilege: number): string => {
  switch (privilege) {
    case 1:
      return 'Ordinær';
    case 2:
      return 'Ansvarsvakt';
    case 3:
      return 'Superbruker';
    default:
      return 'Ikke tilgjengelig';
  }
};

const UserInfoPanel: React.FC<UserInfoPanelProps> = ({ user, onRefresh }) => {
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
            console.error('Feil ved henting av brukerdetaljer:', error);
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

  const handleAttendanceDeleted = () => {
    if (onRefresh) {
      onRefresh();
    }
  };

  return (
    <div>
      <Text><strong>Navn:</strong> {user.name}</Text>
      <Text><strong>Telefon:</strong> {user.phone}</Text>
      <Text><strong>E-post:</strong> {user.email}</Text>
      <Text><strong>Fødselsdag:</strong> {formatBirthday(user.ssn)}</Text>
      <Text><strong>Privilegie:</strong> {getPrivilegeLabel(user.priveledge)}</Text>
      <Text><strong>Poeng:</strong> {user.points}</Text>
      <Text><strong>Roller:</strong> {user.roles.map(role => role.description).join(', ') || 'Ikke tilgjengelig'}</Text>
      
      {miniLog.length > 0 && (
        <div>
          <Text><strong>Logg:</strong></Text>
          {miniLog.map((log, index) => (
            <Text key={index}>&bull; {log}</Text>
          ))}
        </div>
      )}
      
      {user.roles && user.roles.length > 0 && (
        <>
          <Divider my="lg" />
          <UserEventTable userId={user.phone} onAttendanceDeleted={handleAttendanceDeleted} />
        </>
      )}
    </div>
  );
}

export default UserInfoPanel;
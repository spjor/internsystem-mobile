import { useEffect, useState } from 'react';
import { Avatar, Container, Stack, Text, Title, Card, Table, Tabs } from "@mantine/core";
import { getCurrentUser, getUserEventAttendances } from 'src/features/users/services/user-service';
import User from 'src/types/user';
import { formatPhoneNumber, formatBirthday } from 'src/util/date-format';
import useAuth from 'src/hooks/use-auth';
import { EventAttendance } from 'src/types/eventAttendance';
import Vaktkrav from './vaktkrav';

export default function Profile() {
    const { getUserId, isAuthenticated } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [eventAttendances, setEventAttendances] = useState<EventAttendance[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<string | null>('vaktkrav');

    const getPrivilegeName = (privilege: number): string => {
        switch (privilege) {
            case 1:
                return 'Ordinær';
            case 2:
                return 'Avakt';
            case 3:
                return 'Superbruker';
            default:
                return 'Ukjent';
        }
    };

     useEffect(() => {
        if (isAuthenticated()) {
            const userId = getUserId();
            
            getCurrentUser(userId)
                .then((userData) => {
                    setUser(userData);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error("Error fetching user data:", err);
                    setError(err.message || "En uventet feil oppstod");
                    setLoading(false);
                });
            getUserEventAttendances(userId)
                .then((attendanceData) => {
                    setEventAttendances(attendanceData);
                })
                .catch((err) => {
                    console.warn("Could not fetch event attendances: ", err);
                    setEventAttendances([]);
                });
        } else {
            setLoading(false);
        }
    }, [isAuthenticated, getUserId]);

    if (loading) {
        return <p>Laster...</p>;
    }

    if (error) {
        return <p>Feil ved lasting av profil: {error}</p>;
    }

    if (!user) {
        return <p>Ingen brukerdata funnet.</p>;
    }

    return (
        <Container size="sm" style={{ textAlign: 'center' }}>
            <Avatar src={'default-profile-image.png'} size="xl" mx="auto" />
            <Title order={2} mt="sm">{user.name}</Title>
            <Text color="dimmed">Privilegium: {getPrivilegeName(user.priveledge)}</Text>

            <Card withBorder radius="md" mt="xl" shadow="sm">
                <Stack align="left" px="md" py="sm">
                    <Text size="sm"><strong>Kontaktinformasjon:</strong></Text>
                    <Text size="sm"><strong>Telefon:</strong> {formatPhoneNumber(user.phone)}</Text>
                    <Text size="sm"><strong>E-post:</strong> {user.email}</Text>
                    <Text size="sm"><strong>Fødselsdag:</strong> {formatBirthday(user.ssn) || 'Ikke tilgjengelig'}</Text>
                    <Text size="sm" mt="sm"><strong>Roller: </strong></Text>
                    <Text size="sm">{user.roles.map(role => role.description).join(', ') || 'Ingen roller tildelt'}</Text>
                </Stack>
            </Card>

            <Card withBorder radius="md" mt="xl" shadow="sm">
                <Tabs value={activeTab} onChange={setActiveTab}>
                    <Tabs.List>
                        <Tabs.Tab value="vaktkrav">Vaktkrav</Tabs.Tab>
                        <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
                    </Tabs.List>

                    <Tabs.Panel value="vaktkrav" pt="xs">
                        <Vaktkrav 
                            totalShifts={user.totalShifts}
                            shiftsThisSemester={user.shiftsThisSemester}
                            maxShiftRequirement={user.maxShiftRequirement}
                        />
                    </Tabs.Panel>

                    <Tabs.Panel value="historikk" pt="xs">
                        <Stack align="left" px="md" py="sm">
                            <Text size="sm"><strong>Arrangementsdeltakelse:</strong></Text>
                            <Table>
                                <thead>
                                    <tr>
                                        <th>Arrangement</th>
                                        <th>Dato</th>
                                        <th>Tid</th>
                                        <th>Rolle</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {eventAttendances.length > 0 ? (
                                        eventAttendances.map((attendance, index) => (
                                            <tr key={index}>
                                                <td>{attendance.name}</td>
                                                <td>{attendance.date}</td>
                                                <td>{attendance.timeInterval}</td>
                                                <td>{attendance.roleName}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4}>Ingen arrangementsdeltakelse funnet</td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>
                        </Stack>
                    </Tabs.Panel>
                </Tabs>
            </Card>
        </Container>
    );
}
import { useEffect, useState } from 'react';
import { Avatar, Container, Stack, Text, Title, Card, Table, Tabs } from "@mantine/core";
import { getCurrentUser, getUserEventAttendances } from 'src/features/users/services/user-service';
import User from 'src/types/user';
import { formatPhoneNumber, formatBirthday, toDateString, toTimeIntervalString } from 'src/util/date-format';
import useAuth from 'src/hooks/use-auth';
import { EventAttendance } from 'src/types/eventAttendance';

export default function Profile() {
    const { getUserId, isAuthenticated } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [eventAttendances, setEventAttendances] = useState<EventAttendance[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<string>('historikk');

    useEffect(() => {
        if (isAuthenticated()) {
            const userId = getUserId();
            getCurrentUser(userId)
                .then((userData) => {
                    setUser(userData);
                    return getUserEventAttendances(userId); 
                })
                .then((attendanceData) => {
                    setEventAttendances(attendanceData);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error("Error fetching user data or event attendances:", err);
                    setError(err.message || "An unexpected error occurred");
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, [isAuthenticated, getUserId]);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error loading profile: {error}</p>;
    }

    if (!user) {
        return <p>No user data found.</p>;
    }

    return (
        <Container size="sm" style={{ textAlign: 'center' }}>
            <Avatar src={'default-profile-image.png'} size="xl" mx="auto" />
            <Title order={2} mt="sm">{user.name}</Title>
            <Text color="dimmed">Privilege: {user.priveledge}</Text>

            <Card withBorder radius="md" mt="xl" shadow="sm">
                <Stack align="left" px="md" py="sm">
                    <Text size="sm"><strong>Contact Information:</strong></Text>
                    <Text size="sm"><strong>Phone:</strong> {formatPhoneNumber(user.phone)}</Text>
                    <Text size="sm"><strong>Email:</strong> {user.email}</Text>
                    <Text size="sm"><strong>Birthday:</strong> {formatBirthday(user.ssn) || 'N/A'}</Text>
                    <Text size="sm" mt="sm"><strong>Roles: </strong></Text>
                    {user.roles.length > 0 ? (
                        user.roles.map((role, index) => (
                            <Text size="sm" key={index}>{role.description || 'No description available'}</Text>
                        ))
                    ) : (
                        <Text size="sm">No roles assigned</Text>
                    )}
                </Stack>
            </Card>

            <Card withBorder radius="md" mt="xl" shadow="sm">
                <Tabs value={activeTab} onChange={setActiveTab}>
                    <Tabs.List>
                        <Tabs.Tab value="vaktkrav">Vaktkrav</Tabs.Tab>
                        <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
                    </Tabs.List>

                    <Tabs.Panel value="vaktkrav" pt="xs">
                        <Stack align="left" px="md" py="sm">
                            <Text size="sm"><strong>Vaktkrav:</strong></Text>
                            <Text size="sm">You can put your Vaktkrav-related content here.</Text>
                            {/* You could display shift requirements or other relevant data here */}
                        </Stack>
                    </Tabs.Panel>

                    <Tabs.Panel value="historikk" pt="xs">
                        <Stack align="left" px="md" py="sm">
                            <Text size="sm"><strong>Event Attendances:</strong></Text>
                            <Table>
                                <thead>
                                    <tr>
                                        <th>Event</th>
                                        <th>Date</th>
                                        <th>Time</th>
                                        <th>Role</th>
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
                                            <td colSpan={4}>No event attendances found</td>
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

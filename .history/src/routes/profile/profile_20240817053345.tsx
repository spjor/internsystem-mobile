import { useEffect, useState } from 'react';
import { Avatar, Container, Stack, Text, Title, Card, Tabs, Table, Loader } from "@mantine/core";
import { getCurrentUser } from 'src/features/users/services/user-service';
import User from 'src/types/user';
import { formatPhoneNumber, formatBirthday } from 'src/util/date-format';
import useAuth from 'src/hooks/use-auth';
import { getUserEventAttendances } from 'src/features/users/services/user-service';

export default function Profile() {
    const { getUserId, isAuthenticated } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [eventAttendances, setEventAttendances] = useState<any[]>([]);  // Use your actual type here
    const [loadingEvents, setLoadingEvents] = useState(true);

    useEffect(() => {
        if (isAuthenticated()) {
            const userId = getUserId();
            getCurrentUser(userId)
                .then((userData) => {
                    setUser(userData);
                    setLoading(false);
                    return getUserEventAttendances(userId);  // Fetch event attendances
                })
                .then((attendances) => {
                    setEventAttendances(attendances);
                    setLoadingEvents(false);
                })
                .catch((err) => {
                    console.error("Error fetching user data:", err);
                    setError(err.message || "An unexpected error occurred");
                    setLoading(false);
                    setLoadingEvents(false);
                });
        } else {
            setLoading(false);
            setLoadingEvents(false);
        }
    }, [isAuthenticated, getUserId]);

    if (loading) {
        return <Loader />;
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

            <Tabs defaultValue="vaktkrav" mt="xl">
                <Tabs.List grow>
                    <Tabs.Tab value="vaktkrav">Vaktkrav</Tabs.Tab>
                    <Tabs.Tab value="historikk">Historikk</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="vaktkrav">
                    {/* Implement your Vaktkrav content here */}
                    <Text mt="md">Vaktkrav content goes here...</Text>
                </Tabs.Panel>

                <Tabs.Panel value="historikk">
                    {loadingEvents ? (
                        <Loader />
                    ) : (
                        <Table striped highlightOnHover withTableBorder mt="md">
                            <Table.Thead>
                                <Table.Tr>
                                    <Table.Th>Event</Table.Th>
                                    <Table.Th>Role</Table.Th>
                                    <Table.Th>From Date</Table.Th>
                                    <Table.Th>To Date</Table.Th>
                                </Table.Tr>
                            </Table.Thead>
                            <Table.Tbody>
                                {eventAttendances.map((attendance, index) => (
                                    <Table.Tr key={index}>
                                        <Table.Td>{attendance.eventName}</Table.Td>
                                        <Table.Td>{attendance.roleName}</Table.Td>
                                        <Table.Td>{attendance.fromDate}</Table.Td>
                                        <Table.Td>{attendance.toDate}</Table.Td>
                                    </Table.Tr>
                                ))}
                            </Table.Tbody>
                        </Table>
                    )}
                </Tabs.Panel>
            </Tabs>
        </Container>
    );
}

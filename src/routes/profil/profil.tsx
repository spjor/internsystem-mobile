import { useEffect, useState, useContext } from 'react';
import { Avatar, Container, Stack, Text, Title, Card } from "@mantine/core";
import { AuthContext } from 'src/lib/auth-provider';
import { getCurrentUser } from 'src/features/users/services/user-service';
import User from 'src/types/user';
import { formatPhoneNumber, formatBirthday } from 'src/util/date-format';

export default function Profile() {
    const { getUserId, isAuthenticated } = useContext(AuthContext);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
            <Avatar src={user.profileImage || 'default-profile-image.png'} size="xl" mx="auto" />
            <Title order={2} mt="sm">{user.name}</Title>
            <Text color="dimmed">Privilege: {user.priviledge}</Text>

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
        </Container>
    );
}

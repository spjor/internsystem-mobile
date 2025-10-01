import { Card, Text, Group, Stack, Badge, Loader, ActionIcon, Divider } from "@mantine/core";
import { useMutation, useQuery } from "@tanstack/react-query";
import { IconCheck, IconX, IconClock } from "@tabler/icons-react";
import { getPendingShiftRequests, acceptShiftRequest, declineShiftRequest } from "src/features/shifts/services/shift-service";
import queryClient from "src/lib/react-query";
import ShiftRequest from "src/types/shiftRequest";
import { useState } from "react";

export default function PendingShiftRequests() {
    const [processingRequest, setProcessingRequest] = useState<{ id: number, action: 'accept' | 'decline' } | null>(null);
    
    const { data: requests, isLoading} = useQuery({
        queryKey: ['shift-requests', 'pending'],
        queryFn: getPendingShiftRequests,
        refetchInterval: 30000,
    });

    const handleRequest = useMutation({
        mutationFn: async ({ requestId, action }: { requestId: number; action: 'accept' | 'decline' }) => {
            setProcessingRequest({ id: requestId, action });
            if (action === 'accept') {
                return acceptShiftRequest(requestId);
            } else {
                return declineShiftRequest(requestId);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['shift-requests', 'pending'] });
            queryClient.invalidateQueries({ queryKey: ['event', 'shifts'] });
            setProcessingRequest(null);
        },
        onError: () => {
            setProcessingRequest(null);
        }
    });

    if (isLoading) {
        return (
            <Card withBorder radius="md" p="xl" shadow="sm">
                <Group justify="center">
                    <Loader size="md" />
                    <Text c="dimmed">Laster ventende forespørsler...</Text>
                </Group>
            </Card>
        );
    }
   
    if (!requests || requests.length === 0) {
        return null;
    }

    return (
        <Card withBorder radius="md" p="lg" shadow="sm" bg="gray.0">
            <Group justify="space-between" mb="lg">
                <Group gap="sm">
                    <IconClock size={20} color="var(--mantine-color-orange-6)" />
                    <Text fw={600} size="lg" c="dark">
                        Ventende vaktforespørsler
                    </Text>
                    <Badge variant="filled" color="orange" size="sm" radius="xl">
                        {requests.length}
                    </Badge>
                </Group>
            </Group>
            
            <Stack gap="md">
                {requests.map((request: ShiftRequest, index: number) => (
                    <div key={request.id}>
                        <Card 
                            withBorder 
                            radius="md" 
                            p="sm" 
                            shadow="xs"
                            bg="white"
                        >
                            <Stack gap="sm">
                                <Text fw={600} size="md" c="dark" ta="center">
                                    {request.userName || request.userPhone}
                                </Text>
                                
                                <Stack gap={2} align="center">
                                    <Text size="sm" c="dark" fw={400}>
                                        {request.eventName}
                                    </Text>
                                    <Badge 
                                        variant="light" 
                                        color="gray" 
                                        size="sm" 
                                        radius="sm"
                                        c="dark"
                                    >
                                        {request.roleName}
                                    </Badge>
                                </Stack>
                                
                                <Group justify="center" gap="sm">
                                    <ActionIcon
                                        variant="light"
                                        color="green"
                                        size="lg"
                                        radius="md"
                                        onClick={() => handleRequest.mutate({ 
                                            requestId: request.id, 
                                            action: 'accept' 
                                        })}
                                        loading={processingRequest?.id === request.shiftId && processingRequest?.action === 'accept'}
                                        disabled={processingRequest !== null}
                                    >
                                        <IconCheck size={16} />
                                    </ActionIcon>
                                    
                                    <ActionIcon
                                        variant="light"
                                        color="red"
                                        size="lg"
                                        radius="md"
                                        onClick={() => handleRequest.mutate({ 
                                            requestId: request.id, 
                                            action: 'decline' 
                                        })}
                                        loading={processingRequest?.id === request.shiftId && processingRequest?.action === 'decline'}
                                        disabled={processingRequest !== null}
                                    >
                                        <IconX size={16} />
                                    </ActionIcon>
                                </Group>
                            </Stack>
                        </Card>
                        
                        {index < requests.length - 1 && (
                            <Divider my="xs" variant="dashed" />
                        )}
                    </div>
                ))}
            </Stack>
        </Card>
    );
}
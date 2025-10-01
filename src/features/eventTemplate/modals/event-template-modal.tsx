import { useState, useEffect } from 'react';
import { Modal, Button, TextInput, NumberInput, Grid, Group, Text, Textarea, Flex } from '@mantine/core';
import EventTemplate from 'src/types/eventTemplate';
import {Role} from 'src/types/role';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';

interface EventTypeRole {
  roleId: number;
  roleName: string;
  requiredQuantity: number;
}

type CreateEventTemplateDTO = {
    name: string;
    description?: string;
    defaultDurationHours?: number;
    requiredRoles: EventTypeRole[];
}

interface EventTemplateModalProps {
    opened: boolean;
    onClose: () => void;
    eventTemplate: EventTemplate | null;
    availableRoles: Role[];
    onSave: (data: CreateEventTemplateDTO) => Promise<void>;
    isCreating?: boolean;
}

function EventTemplateModal({ 
    opened, 
    onClose, 
    eventTemplate, 
    availableRoles,
    onSave,
    isCreating = false
}: EventTemplateModalProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [defaultDurationHours, setDefaultDurationHours] = useState<number>(4);
    const [requiredRoles, setRequiredRoles] = useState<EventTypeRole[]>([]);

    useEffect(() => {
        if (eventTemplate) {
            setName(eventTemplate.name || '');
            setDescription(eventTemplate.description || '');
            setDefaultDurationHours(eventTemplate.defaultDurationHours || 4);
            setRequiredRoles(eventTemplate.requiredRoles || []);
        } else {
            setName('');
            setDescription('');
            setDefaultDurationHours(4);
            setRequiredRoles([]);
        }
    }, [eventTemplate]);

    const addRole = (role: Role) => {
        if (!requiredRoles.find(r => r.roleId === role.roleId)) {
            setRequiredRoles(prev => [...prev, {
                roleId: role.roleId,
                roleName: role.description,
                requiredQuantity: 1
            }]);
        }
    };

    const updateRoleQuantity = (roleId: number, quantity: number) => {
        setRequiredRoles(prev => prev.map(role => 
            role.roleId === roleId ? { ...role, requiredQuantity: quantity } : role
        ));
    };

    const removeRole = (roleId: number) => {
        setRequiredRoles(prev => prev.filter(role => role.roleId !== roleId));
    };

    const handleSave = async () => {
        const eventTemplateData = {
            name,
            description,
            defaultDurationHours,
            requiredRoles
        };
        await onSave(eventTemplateData);
        onClose();
    };

    return (
        <Modal 
            opened={opened} 
            onClose={onClose} 
            title={isCreating ? 'Create Event Template' : 'Edit Event Template'} 
            centered
            size="lg"
        >
            <Grid>
                <Grid.Col span={4}>
                    <Text style={{ fontWeight: 500 }}>Event Template Name</Text>
                </Grid.Col>
                <Grid.Col span={8}>
                    <TextInput
                        value={name}
                        required
                        onChange={(event) => setName(event.currentTarget.value)}
                        placeholder="Enter template name"
                    />
                </Grid.Col>

                <Grid.Col span={4}>
                    <Text style={{ fontWeight: 500 }}>Description</Text>
                </Grid.Col>
                <Grid.Col span={8}>
                    <Textarea
                        value={description}
                        onChange={(event) => setDescription(event.currentTarget.value)}
                        placeholder="Enter description"
                        rows={3}
                    />
                </Grid.Col>

                <Grid.Col span={4}>
                    <Text style={{ fontWeight: 500 }}>Default Duration (hours)</Text>
                </Grid.Col>
                <Grid.Col span={8}>
                    <NumberInput
                        value={defaultDurationHours}
                        required
                        onChange={(value) => setDefaultDurationHours(value as number)}
                        min={1}
                        max={24}
                    />
                </Grid.Col>

                <Grid.Col span={4}>
                    <Text style={{ fontWeight: 500 }}>Required Roles</Text>
                </Grid.Col>
                <Grid.Col span={8}>
                    <div>
                        {requiredRoles.map((role) => (
                            <Flex key={role.roleId} align="center" gap="sm" mb="xs">
                                <Text style={{ flex: 1 }}>{role.roleName}</Text>
                                <NumberInput
                                    value={role.requiredQuantity}
                                    onChange={(value) => updateRoleQuantity(role.roleId, value as number)}
                                    min={1}
                                    max={20}
                                    w={80}
                                />
                                <IconDeleteButton
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeRole(role.roleId);
                                    }}
                                />
                            </Flex>
                        ))}

                        {availableRoles && availableRoles.length > 0 && (
                            <div style={{ marginTop: '1rem' }}>
                                <Text size="sm" c="dimmed" mb="xs">Add roles:</Text>
                                <Flex gap="xs" wrap="wrap">
                                    {availableRoles
                                        .filter(role => !requiredRoles.find(fr => fr.roleId === role.roleId))
                                        .map((role) => (
                                            <Button
                                                key={role.roleId}
                                                variant="light"
                                                size="xs"
                                                onClick={() => addRole(role)}
                                            >
                                                {role.description}
                                            </Button>
                                        ))}
                                </Flex>
                            </div>
                        )}
                    </div>
                </Grid.Col>

                <Grid.Col span={12}>
                    <Group align="center" style={{ marginTop: '20px' }}>
                        <Button onClick={handleSave} disabled={!name.trim()}>
                            {isCreating ? 'Create' : 'Update'}
                        </Button>
                    </Group>
                </Grid.Col>
            </Grid>
        </Modal>
    );
}

export default EventTemplateModal;
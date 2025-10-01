import { useState, useEffect } from 'react';
import { Button, TextInput, NumberInput, Text, Textarea, Flex, Select, Stack } from '@mantine/core';
import EventTemplate from 'src/types/eventTemplate';
import { Role } from 'src/types/role';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';
import { createEventTemplate, updateEventTemplate } from '../service/eventTemplate-service';

interface EventTypeRole {
  roleId: number;
  roleName: string;
  requiredQuantity: number;
}

export type CreateEventTemplateDTO = {
    name: string;
    description?: string;
    defaultDurationHours?: number;
    requiredRoles: EventTypeRole[];
}

interface EventTemplateFormProps {
    eventTemplate?: EventTemplate | null;
    availableRoles: Role[];
    onSuccess: () => void;
    isCreating?: boolean;
}

function EventTemplateForm({ 
    eventTemplate, 
    availableRoles,
    onSuccess,
    isCreating = false
}: EventTemplateFormProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [defaultDurationHours, setDefaultDurationHours] = useState<number>(4);
    const [requiredRoles, setRequiredRoles] = useState<EventTypeRole[]>([]);
    const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);

 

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

    const addRoleFromSelect = () => {
    if (selectedRoleId) {
        const role = availableRoles.find(r => r.roleId === Number(selectedRoleId));
        if (role) {
            addRole(role);
            setSelectedRoleId(null); 
        }
    }
};

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const eventTemplateData = { name, description, defaultDurationHours, requiredRoles };
        
        try {
            if (isCreating) {
                await createEventTemplate(eventTemplateData);
            } else if (eventTemplate) {
                await updateEventTemplate(eventTemplate.id, eventTemplateData);
            }
            onSuccess();
        } catch (error) {
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack gap="md">
                <TextInput
                    label="Navn på arrangementmal"
                    value={name}
                    required
                    onChange={(event) => setName(event.currentTarget.value)}
                    placeholder="Skriv inn malnavn"
                />

                <Textarea
                    label="Beskrivelse"
                    value={description}
                    onChange={(event) => setDescription(event.currentTarget.value)}
                    placeholder="Skriv inn beskrivelse"
                    rows={3}
                />

                <NumberInput
                    label="Varighet (timer)"
                    value={defaultDurationHours}
                    required
                    onChange={(value) => setDefaultDurationHours(value as number)}
                    min={1}
                    max={24}
                />

                <div>
                    <Text size="sm" fw={500} mb="xs">Nødvendige roller</Text>
                    
                    {requiredRoles.length > 0 && (
                        <Stack gap="xs" mb="md">
                            <Text size="sm" c="dimmed">Valgte roller:</Text>
                            {requiredRoles.map((role) => (
                                <Flex key={role.roleId} align="center" gap="sm" p="xs" style={{ backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
                                    <Text style={{ flex: 1, fontWeight: 500 }}>{role.roleName}</Text>
                                    <NumberInput
                                        value={role.requiredQuantity}
                                        onChange={(value) => updateRoleQuantity(role.roleId, value as number)}
                                        min={1}
                                        max={20}
                                        w={80}
                                        size="xs"
                                        defaultValue={1}
                                    />
                                    <IconDeleteButton
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeRole(role.roleId);
                                        }}
                                    />
                                </Flex>
                            ))}
                        </Stack>
                    )}

                    {availableRoles && availableRoles.length > 0 && (
                        <div>
                            <Text size="sm" c="dimmed" mb="xs">Legg til rolle:</Text>
                            <Flex gap="sm" align="end">
                                <Select
                                    placeholder="Velg en rolle å legge til"
                                    value={selectedRoleId}
                                    onChange={setSelectedRoleId}
                                    data={availableRoles
                                        .filter(role => !requiredRoles.find(fr => fr.roleId === role.roleId))
                                        .map(role => ({
                                            value: role.roleId.toString(),
                                            label: role.description
                                        }))}
                                    searchable
                                    style={{ flex: 1 }}
                                    disabled={availableRoles.filter(role => !requiredRoles.find(fr => fr.roleId === role.roleId)).length === 0}
                                />
                                <Button
                                    onClick={addRoleFromSelect}
                                    disabled={!selectedRoleId}
                                    size="sm"
                                    variant="light"
                                    type="button"
                                >
                                    Legg til
                                </Button>
                            </Flex>
                            {availableRoles.filter(role => !requiredRoles.find(fr => fr.roleId === role.roleId)).length === 0 && (
                                <Text size="xs" c="dimmed" mt="xs">
                                    Alle tilgjengelige roller er lagt til
                                </Text>
                            )}
                        </div>
                    )}
                </div>
            </Stack>
            
            <Button 
                type="submit" 
                fullWidth 
                mt="xl" 
                radius="md"
                disabled={!name.trim() || !defaultDurationHours}
            >
                {isCreating ? 'Opprett mal' : 'Oppdater mal'} 
            </Button>
        </form>
    );
}

export default EventTemplateForm;
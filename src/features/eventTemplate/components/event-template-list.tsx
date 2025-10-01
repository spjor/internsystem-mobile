import { useState } from 'react';
import { Center, Loader, Table, Group, Title } from "@mantine/core";
import EventTemplate from 'src/types/eventTemplate';
import useEventTemplate from 'src/features/eventTemplate/hooks/use-event-template';
import EventTemplateModal from 'src/features/eventTemplate/modals/event-template-modal';
import { deleteEventTemplate, updateEventTemplate } from 'src/features/eventTemplate/service/eventTemplate-service';
import { toDateString } from 'src/util/date-format';
import IconDeleteButton from 'src/components/buttons/IconDeleteButton';

export default function EventTemplatesList() {
    const { data, availableRoles, isLoading, isError, error, refetch } = useEventTemplate();
    const [selectedEventTemplate, setSelectedEventTemplate] = useState<EventTemplate | null>(null);
    const [modalOpened, setModalOpened] = useState(false);

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Uventet feil: {error?.message}</p>;
    }

    if (!data || data.length === 0) {
        return (
            <Center>
                <div style={{ textAlign: 'center' }}>
                    <p>Ingen arrangement maler tilgjengelig</p>
                </div>
            </Center>
        );
    }

    const handleDelete = async (id: number) => {
        if (window.confirm('Er du sikker på at du vil slette denne arrangementmalen?')) {
            try {
                await deleteEventTemplate(id);
                refetch();
            } catch (error) {
                console.error('Failed to delete event template:', error);
            }
        }
    };

    const handleSave = async (data: any) => {
        try {
            if (selectedEventTemplate) {
                await updateEventTemplate(selectedEventTemplate.id, data);
                refetch();
                setModalOpened(false);
            }
        } catch (error) {
            console.error('Failed to save event template:', error);
        }
    };

   const formatRolesDisplay = (roles: any[]) => {
    if (!roles || roles.length === 0) {
        return 'Ingen roller';
    }
    const result = roles.map(role => {
    
        return `${role.requiredQuantity} ${role.roleName}`;
    }).join(', ');
   
    return result;
};
    const sortedData = [...data].sort((a, b) => {
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
    });

    const openEditModal = (eventTemplate: EventTemplate) => {
        setSelectedEventTemplate(eventTemplate);
        setModalOpened(true);
    };

    

    const rows = sortedData.map((eventTemplate: EventTemplate) => (
        <Table.Tr 
            key={eventTemplate.id} 
            onClick={() => openEditModal(eventTemplate)} 
            style={{ cursor: 'pointer' }}
        >
            <Table.Td>
                <div>
                    <div style={{ fontWeight: 500 }}>{eventTemplate.name}</div>
                    {eventTemplate.description && (
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                            {eventTemplate.description}
                        </div>
                    )}
                </div>
            </Table.Td>
            <Table.Td>{formatRolesDisplay(eventTemplate.requiredRoles)}</Table.Td>
            <Table.Td>{eventTemplate.defaultDurationHours}t</Table.Td>
            <Table.Td>{eventTemplate.createdDate ? toDateString(new Date(eventTemplate.createdDate)) : 'Ikke tilgjengelig'}</Table.Td>
            <Table.Td>
                <IconDeleteButton
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(eventTemplate.id);
                    }}
                />
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <>
            <Group justify="space-between" mb="md">
                <Title order={2}>Arrangementmaler</Title>
            </Group>

            <Table striped highlightOnHover withTableBorder>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Navn</Table.Th>
                        <Table.Th>Nødvendige roller</Table.Th>
                        <Table.Th>Varighet</Table.Th>
                        <Table.Th>Opprettet dato</Table.Th>
                        <Table.Th>Handling</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
            </Table>

            {modalOpened && (
                <EventTemplateModal
                    opened={modalOpened}
                    onClose={() => setModalOpened(false)}
                    eventTemplate={selectedEventTemplate}
                    availableRoles={availableRoles || []}
                    onSave={handleSave}
                    isCreating={false}
                />
            )}
        </>
    );
}
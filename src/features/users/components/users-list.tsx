import { useState } from 'react';
import { Center, Loader, Table, SegmentedControl } from "@mantine/core";
import useUsers from "../hooks/use-users";
import Priviledge from "src/types/priviledge";
import { formatBirthday } from "src/util/date-format";
import UserModal from '../modals/user-modal';
import User from 'src/types/user';

export default function UsersList() {
    const { data, isLoading, isError, error, refetch } = useUsers();
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [modalOpened, setModalOpened] = useState(false);
    const [sortConfig, setSortConfig] = useState<{ key: keyof User, direction: 'ascending' | 'descending' } | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>('Active'); 

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error.message}</p>;
    }

    if (!data || data.length === 0) {
        return <p>Ingen her om sommeren</p>;
    }

    const getPriviledgeString = (priviledge: Priviledge) => {
        switch (priviledge) {
            case Priviledge.SuperUser:
                return 'Superbruker';
            case Priviledge.ShiftLeader:
                return 'Ansvarsvakt';
            case Priviledge.Ordinary:
                return 'Ordinær';
        }
    }

    const openModal = (user: User) => {
        setSelectedUser(user);
        setModalOpened(true);
    };

    const handleSave = () => {
        refetch();
        setModalOpened(false);
    };

    const requestSort = (key: keyof User) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const getSortableValue = (user: User, key: keyof User) => {
        const value = user[key];
        if (value === undefined || value === null) {
            return '';
        }
        return value;
    };

    const getPriviledgeValue = (priviledge: Priviledge) => {
        switch (priviledge) {
            case Priviledge.SuperUser:
                return 3;
            case Priviledge.ShiftLeader:
                return 2;
            case Priviledge.Ordinary:
                return 1;
            default:
                return 0;
        }
    }

    const preSortedData = [...data].sort((a, b) => {
        const aValue = getPriviledgeValue(a.priveledge);
        const bValue = getPriviledgeValue(b.priveledge);
        return bValue - aValue; 
    });

    // Filter data by status
    const filteredData = preSortedData.filter(user => {
        switch (statusFilter) {
            case 'Active':
                return !user.suspended && !user.temporaryleave; 
            case 'Suspended':
                return user.suspended === true; 
            case 'Temporary Leave':
                return user.temporaryleave === true;
            default:
                return true;
        }
    });

    const sortedData = sortConfig
        ? [...filteredData].sort((a, b) => {
            let aValue = getSortableValue(a, sortConfig.key);
            let bValue = getSortableValue(b, sortConfig.key);

            if (sortConfig.key === 'priveledge') {
                aValue = getPriviledgeValue(a.priveledge);
                bValue = getPriviledgeValue(b.priveledge);
            }

            if (aValue < bValue) {
                return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
        })
        : filteredData;

    const getSortIndicator = (key: keyof User) => {
        if (sortConfig && sortConfig.key === key) {
            return sortConfig.direction === 'ascending' ? ' ↑' : ' ↓';
        }
        return '';
    };

    const rows = sortedData.map((user) => (
        <Table.Tr key={user.phone} onClick={() => openModal(user)} style={{ cursor: 'pointer' }}>
            <Table.Td>{user.name}</Table.Td>
            <Table.Td>{user.phone}</Table.Td>
            <Table.Td>{user.email}</Table.Td>
            <Table.Td>{formatBirthday(user.ssn)}</Table.Td>
            <Table.Td>{user.totalShifts ?? 0}</Table.Td> 
            <Table.Td>{`${user.shiftsThisSemester ?? 0}/${user.maxShiftRequirement ?? 0}`}</Table.Td>
            <Table.Td>{user.points ?? 0}</Table.Td> 
            <Table.Td>{getPriviledgeString(user.priveledge)}</Table.Td>
            <Table.Td>
                {user.roles.map(role => role.description).join(', ')}
            </Table.Td>
            <Table.Td>{user.suspended ? 'Suspended' : user.temporaryleave ? 'Temporary Leave' : 'Active'}</Table.Td> 
        </Table.Tr>
    ));

    return (
        <>
            <SegmentedControl
                value={statusFilter}
                onChange={setStatusFilter}
                data={[
                    { label: 'Active', value: 'Active' },
                    { label: 'Suspended', value: 'Suspended' },
                    { label: 'Temporary Leave', value: 'Temporary Leave' }
                ]}
                fullWidth
            />

            <Table striped highlightOnHover withTableBorder>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th onClick={() => requestSort('name')}>Navn {getSortIndicator('name')}</Table.Th>
                        <Table.Th onClick={() => requestSort('phone')}>Telefon {getSortIndicator('phone')}</Table.Th>
                        <Table.Th onClick={() => requestSort('email')}>E-post {getSortIndicator('email')}</Table.Th>
                        <Table.Th onClick={() => requestSort('ssn')}>Bursdag {getSortIndicator('ssn')}</Table.Th>
                        <Table.Th onClick={() => requestSort('totalShifts')}>Antall Vakter {getSortIndicator('totalShifts')}</Table.Th>
                        <Table.Th onClick={() => requestSort('maxShiftRequirement')}>Dette semester {getSortIndicator('maxShiftRequirement')}</Table.Th>
                        <Table.Th onClick={() => requestSort('points')}>Poeng {getSortIndicator('points')}</Table.Th>
                        <Table.Th onClick={() => requestSort('priveledge')}>Tilgangsnivå {getSortIndicator('priveledge')}</Table.Th>
                        <Table.Th onClick={() => requestSort('roles')}>Roller {getSortIndicator('roles')}</Table.Th>
                        <Table.Th onClick={() => requestSort('suspended')}>Status {getSortIndicator('suspended')}</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{rows}</Table.Tbody>
            </Table>

            {selectedUser && (
                <UserModal
                    opened={modalOpened}
                    onClose={() => setModalOpened(false)}
                    user={selectedUser}
                    onSave={handleSave}
                />
            )}
        </>
    );
}

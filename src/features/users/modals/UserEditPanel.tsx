import { Stack, TextInput, Select, MultiSelect, Button, Group, NumberInput, Alert, Modal, Text, Card, Badge, Divider, Box } from '@mantine/core';
import { updateUserPhone, updateUserRoles, updateUserInfo, unsuspendUser, removeTemporaryLeave } from '../services/user-service';
import { useEffect, useState } from 'react';
import { getAllRole } from 'src/features/roles/services/role-service';
import User from 'src/types/user';
import { toast } from 'react-toastify';

interface UserEditPanelProps {
  user: User;
  currentUser?: User;
  allUsers?: User[];
  onSave: () => void;
  onClose: () => void;
}

const UserEditPanel: React.FC<UserEditPanelProps> = ({ 
  user, 
  currentUser, 
  allUsers, 
  onSave, 
  onClose 
}) => {
  const [name, setName] = useState<string>(user.name);
  const [phone, setPhone] = useState<string>(user.phone);
  const [email, setEmail] = useState<string>(user.email);
  const [privilege, setPrivilege] = useState<number>(user.priveledge);
  const [shiftRequirement, setShiftRequirement] = useState<number>(user.shiftRequirement);
  const [selectedRoles, setSelectedRoles] = useState<string[]>(user.roles.map(role => role.roleId.toString()));
  const [availableRoles, setAvailableRoles] = useState<{ value: string, label: string }[]>([]);
  
  const [showSelfDemotionModal, setShowSelfDemotionModal] = useState(false);
  const [showLastSuperuserModal, setShowLastSuperuserModal] = useState(false);
  const [showPhoneChangeWarning, setShowPhoneChangeWarning] = useState(false);

  useEffect(() => {
    fetchAvailableRoles();
  }, [user]);

  const validatePhone = (phoneNumber: string): boolean => {
    return /^[0-9]{8}$/.test(phoneNumber);
  };

  const fetchAvailableRoles = async () => {
    try {
      const roles = await getAllRole();
      setAvailableRoles(roles.map(role => ({ value: role.roleId.toString(), label: role.description })));
    } catch (error) {
      console.error('Error fetching available roles:', error);
    }
  };

  const getActiveSuperusers = () => {
    if (!allUsers || !Array.isArray(allUsers)) return [];
    return allUsers.filter(u => 
      u.priveledge === 3 && 
      !u.suspended && 
      !u.temporaryleave
    );
  };

  const isCurrentUser = () => currentUser?.phone === user.phone;

  const handlePrivilegeChange = (value: string | null) => {
    if (!value) return;
    
    const newPrivilege = parseInt(value, 10);
    const activeSuperusers = getActiveSuperusers();
    
    const wouldRemoveLastSuperuser = activeSuperusers.length === 1 && 
                                   activeSuperusers[0].phone === user.phone && 
                                   newPrivilege !== 3;
    
    if (wouldRemoveLastSuperuser) {
      setShowLastSuperuserModal(true);
      return;
    }
    
    if (isCurrentUser() && user.priveledge === 3 && newPrivilege !== 3) {
      setShowSelfDemotionModal(true);
      setPrivilege(newPrivilege);
      return;
    }
    
    setPrivilege(newPrivilege);
  };

  const confirmSelfDemotion = () => {
    setShowSelfDemotionModal(false);
  };

  const cancelSelfDemotion = () => {
    setPrivilege(user.priveledge);
    setShowSelfDemotionModal(false);
  };

  const handleSave = async () => {
    const activeSuperusers = getActiveSuperusers();
    if (activeSuperusers.length === 1 && activeSuperusers[0].phone === user.phone && privilege !== 3) {
      setShowLastSuperuserModal(true);
      return;
    }

    if (phone !== user.phone) {
      setShowPhoneChangeWarning(true);
      return;
    }

    await performActualSave();
  };

  const performActualSave = async () => {
    try {
      await updateUserInfo(user.phone, { 
        name, 
        email, 
        ssn: user.ssn, 
        priviledge: privilege, 
        shiftRequirement 
      });
      
      if (phone !== user.phone) {
        await updateUserPhone(user.phone, phone);
      }
      
      const updatedRoles = selectedRoles.map(roleId => parseInt(roleId, 10));
      await updateUserRoles(user.phone, updatedRoles);
      
      toast.success('Bruker oppdatert!');
      onSave();
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Kunne ikke oppdatere bruker. Vennligst prøv igjen.');
    }
  };

  const handleUnsuspend = async () => {
    try {
      await unsuspendUser(user.phone); 
      toast.success('Suspendering fjernet!');
      onSave();
    } catch (error) {
      console.error('Error unsuspending user:', error);
      toast.error('Kunne ikke fjerne suspendering. Vennligst prøv igjen.');
    }
  };
  
  const handleRemoveTemporaryLeave = async () => {
    try {
      await removeTemporaryLeave(user.phone); 
      toast.success('Midlertidig permisjon fjernet!');
      onSave();
    } catch (error) {
      console.error('Error removing temporary leave:', error);
      toast.error('Kunne ikke fjerne midlertidig permisjon. Vennligst prøv igjen.');
    }
  };

  const activeSuperusers = getActiveSuperusers();

  return (
    <>
      <Stack gap="sm">
        
        <TextInput 
          label="Navn" 
          value={name} 
          onChange={(e) => setName(e.currentTarget.value)} 
        />
        
        <TextInput 
          label="Telefon (8 siffer)" 
          value={phone} 
          maxLength={8}
          onChange={(e) => {
            const value = e.currentTarget.value.replace(/\D/g, '');
            setPhone(value);
          }}
          error={phone && !validatePhone(phone) ? "Telefon må være nøyaktig 8 siffer" : null}
        />
        
        <TextInput 
          label="E-post" 
          value={email} 
          onChange={(e) => setEmail(e.currentTarget.value)} 
        />
        
        <Select
          label="Privilegie"
          value={privilege.toString()}
          onChange={handlePrivilegeChange}
          data={[
            { value: '1', label: 'Ordinær' },
            { value: '2', label: 'Ansvarsvakt' },
            { value: '3', label: 'Superbruker' }
          ]}
        />

        <NumberInput
          label="Skiftkrav"
          value={shiftRequirement}
          onChange={(value) => setShiftRequirement(Number(value ?? 0))}
          min={0}
        />
        
        <MultiSelect
          label="Roller"
          data={availableRoles}
          value={selectedRoles}
          onChange={setSelectedRoles}
          placeholder="Velg roller"
          searchable
          nothingFoundMessage="Ingen alternativer"
        />

        <Group justify="right" mt="md">
          <Button 
            onClick={handleSave} 
            color="red"
            disabled={!validatePhone(phone)}
          >
            Lagre
          </Button>
          
          {user.suspended && (
            <Button color="red" onClick={handleUnsuspend}>
              Fjern suspendering
            </Button>
          )}
          
          {user.temporaryleave && (
            <Button color="red" onClick={handleRemoveTemporaryLeave}>
              Fjern midlertidig permisjon
            </Button>
          )}
          
          <Button color="red" onClick={onClose}>
            Avbryt
          </Button>
        </Group>
      </Stack>

      <Modal
        opened={showPhoneChangeWarning}
        onClose={() => setShowPhoneChangeWarning(false)}
        title="Endre telefonnummer?"
        centered
        size="sm"
      >
        <Stack gap="md">
          <Text>
            Dette vil logge <strong>{user.name}</strong> ut fra alle enheter.
          </Text>
          
          <Text size="sm" c="dimmed">
            Endrer fra {user.phone} til {phone}
          </Text>

          <Group justify="flex-end" gap="sm">
            <Button 
              variant="outline" 
              onClick={() => setShowPhoneChangeWarning(false)}
            >
              Avbryt
            </Button>
            <Button 
              color="red" 
              onClick={() => {
                setShowPhoneChangeWarning(false);
                performActualSave();
              }}
            >
              Fortsett
            </Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={showSelfDemotionModal}
        onClose={() => setShowSelfDemotionModal(false)}
        title="Bekreft endring av egne rettigheter"
        centered
        size="md"
        padding="xl"
      >
        <Stack gap="lg">
          <Alert 
            color="red" 
            title="Advarsel!"
            styles={{
              title: { fontSize: '1.1rem', fontWeight: 600 },
              body: { fontSize: '0.95rem' }
            }}
          >
            Du er i ferd med å fjerne dine egne superbruker-rettigheter.
          </Alert>

          <Text size="md" style={{ lineHeight: 1.6 }}>
            Dette vil fjerne din tilgang til administratorfunksjoner. 
            Du vil <strong>ikke kunne reversere</strong> denne endringen selv.
          </Text>
          
          <Text size="sm" c="dimmed" style={{ lineHeight: 1.5 }}>
            Kun andre superbrukere kan gjenopprette rettighetene dine.
          </Text>

          <Divider />

          <Card withBorder radius="md" padding="lg" bg="gray.0">
            <Group justify="space-between" align="center" mb="xs">
              <Text fw={500} size="sm" c="gray.7">
                Aktive Superbrukere
              </Text>
              <Badge 
                variant="filled" 
                color="red" 
                size="lg"
                style={{ fontSize: '1.1rem', fontWeight: 700 }}
              >
                {activeSuperusers.length}
              </Badge>
            </Group>
            
            <Box>
              <Text size="xs" c="dimmed" style={{ lineHeight: 1.4 }}>
                {activeSuperusers.map(su => su.name).join(', ')}
              </Text>
            </Box>
          </Card>
          
          <Group justify="flex-end" gap="md" mt="md">
            <Button 
              variant="outline" 
              onClick={cancelSelfDemotion}
              size="md"
              color="gray"
            >
              Avbryt
            </Button>
            <Button 
              color="red" 
              onClick={confirmSelfDemotion}
              size="md"
              variant="filled"
            >
              Ja, fortsett
            </Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={showLastSuperuserModal}
        onClose={() => setShowLastSuperuserModal(false)}
        title="Kan ikke fjerne siste superbruker"
        centered
        size="md"
        padding="xl"
      >
        <Stack gap="lg">
          <Alert 
            color="red" 
            title="Operasjon ikke tillatt"
            styles={{
              title: { fontSize: '1.1rem', fontWeight: 600 },
              body: { fontSize: '0.95rem' }
            }}
          >
            Du kan ikke fjerne den siste aktive superbrukeren fra systemet.
          </Alert>
          
          <Text size="md" style={{ lineHeight: 1.6 }}>
            Systemet må alltid ha <strong>minst én aktiv superbruker</strong> for å sikre 
            administrativ tilgang.
          </Text>
          
          <Text size="sm" c="dimmed" style={{ lineHeight: 1.5 }}>
            Opprett eller reaktiver en annen superbruker før du fortsetter.
          </Text>

          <Divider />

          <Card withBorder radius="md" padding="lg" bg="red.0">
            <Group justify="space-between" align="center" mb="xs">
              <Text fw={500} size="sm" c="red.7">
                Aktive Superbrukere
              </Text>
              <Badge 
                variant="filled" 
                color="red" 
                size="lg"
                style={{ fontSize: '1.1rem', fontWeight: 700 }}
              >
                {activeSuperusers.length}
              </Badge>
            </Group>
            
            <Box>
              <Text size="xs" c="red.6" style={{ lineHeight: 1.4 }}>
                {activeSuperusers.map(su => su.name).join(', ')}
              </Text>
            </Box>
          </Card>
          
          <Group justify="flex-end" mt="md">
            <Button 
              onClick={() => setShowLastSuperuserModal(false)}
              size="md"
              variant="filled"
            >
              Forstått
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
};

export default UserEditPanel;
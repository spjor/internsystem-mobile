import useAuth from 'src/hooks/use-auth';
import { Outlet, useNavigate } from 'react-router-dom';
import { AppShell, Burger, Divider, Group, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import KronbarLogo from 'src/components/logo/kronbar-logo';

export default function AppLayout() {
    const [opened, { toggle }] = useDisclosure();
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    if(!isAuthenticated()) {
        navigate('/login');
    }

    return (
        <AppShell
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
            padding="md"
        >
            <AppShell.Navbar>
                <AppShell.Section my="md">
                    <Group h="100%" px="md">
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                        <KronbarLogo size="50px" />
                        <Text size="lg">Kronbar Intern</Text>
                    </Group>
                </AppShell.Section>

                <Divider/>

                <AppShell.Section grow my="md">
                    <NavLink label="Dashbord" onClick={() => navigate("/dashboard")} />
                    <NavLink label="Informasjon" onClick={() => navigate("/information")} />
                    <NavLink label="Arrangementer" onClick={() => navigate("/events")} />
                    <NavLink label="Frivillige" onClick={() => navigate("/users")} />
                </AppShell.Section>
                
                <AppShell.Section>
                    <NavLink label="Logg ut" onClick={() => logout().then(() => navigate("/login"))} />
                </AppShell.Section>
            </AppShell.Navbar>

            <AppShell.Main >
                <Outlet />
            </AppShell.Main >
        </AppShell>
    );
}

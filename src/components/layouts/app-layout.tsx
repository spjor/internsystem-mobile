import useAuth from 'src/hooks/use-auth';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { AppShell, Burger, Button, Divider, Drawer, Flex, Group, rem, ScrollArea, useMatches } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Navbar from '../navbar/navbar';
import KronbarLogoLink from '../logo/kronbar-logo-link';

export default function AppLayout() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
    const justifyHeader = useMatches({ base: 'space-between', sm: 'space-around'});

    if(!isAuthenticated()) {
        return <Navigate to="login" />;
    }

    const onClickLogout = () => logout().then(() => navigate("/login"));

    return (
        <AppShell
            header={{ height: "60" }}
            padding="lg"
        >
            <AppShell.Header >
                <Group justify={justifyHeader} px="lg" h="100%">
                    <Group h="100%">
                        <KronbarLogoLink size="50" />
                        <Navbar direction='row' h="100%" visibleFrom="sm" />    
                    </Group>

                    <Button  visibleFrom="sm"  onClick={onClickLogout}>Logg ut</Button>   

                    <Burger opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" size="md" />
                </Group>
            </AppShell.Header>

            <AppShell.Navbar>
                <Drawer
                    opened={drawerOpened}
                    onClose={closeDrawer}
                    position="left"
                    size="md"
                    title={<KronbarLogoLink size="50" />}
                    padding="md"
                    hiddenFrom="sm"
                    zIndex={1000000}
                >
                    <ScrollArea h={`calc(100vh - ${rem(80)})`} mx="-md">
                        <Divider  />
                        <Navbar direction='column' onNavLinkClick={closeDrawer}/>
                        <Divider my="sm" />
                        <Flex px="xs"  direction="column" >
                            <Button onClick={onClickLogout}>Logg ut</Button>   
                        </Flex>
                    </ScrollArea>
                </Drawer>
            </AppShell.Navbar>
            
            <AppShell.Main >
                <Outlet />
            </AppShell.Main >
        </AppShell>
    );
}

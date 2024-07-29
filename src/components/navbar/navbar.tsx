import { Navigate, NavLink as ReactRouterNavLink, useNavigate, } from "react-router-dom";
import { Avatar, Burger, Button, Divider, Drawer, Flex, Group, NavLink as MantineNavLink, Menu, rem, ScrollArea, useMatches } from '@mantine/core';
import React from "react";
import KronbarLogoLink from "../logo/kronbar-logo-link";
import { useDisclosure } from "@mantine/hooks";
import useAuth from "src/hooks/use-auth";

type NavbarLinkProps = {
    label: React.ReactNode
    route: string
    onClick?: () => void
    children?: React.ReactElement<NavbarLinkProps>[] | React.ReactElement<NavbarLinkProps>
}

function NavbarLink({ label, route, onClick, children }: NavbarLinkProps) {
    if(!children) {
        return (
            <MantineNavLink 
                onClick={onClick} 
                renderRoot={(props) => (
                    <ReactRouterNavLink to={route} {...props}>
                        {label}
                    </ReactRouterNavLink>
                )} 
            />
        );
    }

    return (
        <Menu trigger="hover" offset={-3} position="bottom-start" shadow="md">
            <MantineNavLink 
                onClick={onClick} 
                renderRoot={(props) => (
                    <Menu.Target>
                        <ReactRouterNavLink to={route} {...props}>
                            {label}
                        </ReactRouterNavLink>
                    </Menu.Target>
                )} 
            />
            
            <Menu.Dropdown w={180}>
                {Array.isArray(children) ? children.map((link) => <Menu.Item p={0}>{link}</Menu.Item>) : <Menu.Item p={0}>{children}</Menu.Item>}
            </Menu.Dropdown>
        </Menu>
    );
}

const Navbar = React.memo(function Navbar() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
    const justifyHeader = useMatches({ base: 'space-between', sm: 'space-around'});

    if(!isAuthenticated()) {
        return <Navigate to="/login" />;
    }

    const onNavLinkClick = closeDrawer;
    const onClickLogout = () => logout().then(() => navigate("/login"));

    return (
        <>
            <Group justify={justifyHeader} px="lg" h="100%">
                <Group h="100%">
                <KronbarLogoLink size="50" />
                <Flex direction="row" h="100%" visibleFrom="sm">
                    <NavbarLink label="Kunngjøringer" route="/posts" onClick={onNavLinkClick} />
                    <NavbarLink label="Arrangementer" route="/events" onClick={onNavLinkClick}>
                        <NavbarLink label="Nytt arrangement" route="/events/new" onClick={onNavLinkClick} />
                    </NavbarLink>
                    <NavbarLink label="Frivillige" route="/users" onClick={onNavLinkClick}>
                        <NavbarLink label="Legg til ny tøffing" route="/users/new" onClick={onNavLinkClick} />
                    </NavbarLink>
                    <NavbarLink label="Informasjon" route="information" onClick={onNavLinkClick} />
                </Flex>
                </Group>
                    
                <Flex direction="row" h="100%" visibleFrom="sm">
                    <NavbarLink label={<Group><Avatar />Profil</Group>} route="/profil" onClick={onNavLinkClick}>
                            <NavbarLink label="Endre Passord" route="/profil/endre-passord" onClick={onNavLinkClick} />
                            <NavbarLink label="Endre Personalinfo" route="/profil/endre-info" onClick={onNavLinkClick} />
                            <NavbarLink label={<Button fullWidth>Logg ut</Button>} route="/login" onClick={onClickLogout} />
                    </NavbarLink>
                </Flex>
                <Burger opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" size="md" />
            </Group>

            <Drawer
                opened={drawerOpened}
                onClose={closeDrawer}
                position="top"
                size="md"
                title={<KronbarLogoLink size="50" />}
                padding="md"
                hiddenFrom="sm"
                zIndex={1000000}
            >
                <ScrollArea h={`calc(100vh - ${rem(80)})`} mx="-md">
                    <Divider  />
                    <Flex direction="column" h="100%">
                        <NavbarLink label="Kunngjøringer" route="/posts" onClick={onNavLinkClick} />
                        <NavbarLink label="Arrangementer" route="/events" onClick={onNavLinkClick}>
                            <NavbarLink label="Nytt arrangement" route="/events/new" onClick={onNavLinkClick} />
                        </NavbarLink>
                        <NavbarLink label="Frivillige" route="/users" onClick={onNavLinkClick}>
                            <NavbarLink label="Legg til ny tøffing" route="/users/new" onClick={onNavLinkClick} />
                        </NavbarLink>
                        <NavbarLink label="Informasjon" route="information" onClick={onNavLinkClick}/>
                    </Flex>
                    <Divider my="sm" />
                    <Flex px="xs"  direction="column" >
                        <NavbarLink label={<Group><Avatar />Profil</Group>} route="/profil" onClick={onNavLinkClick}>
                                <NavbarLink label="Endre Passord" route="/profil/endre-passord" onClick={onNavLinkClick} />
                                <NavbarLink label="Endre Personalinfo" route="/profil/endre-info" onClick={onNavLinkClick} />
                        </NavbarLink>
                        <Divider my="sm" />
                        <NavbarLink label={<Button fullWidth>Logg ut</Button>} route="/login" onClick={onClickLogout} />
                    </Flex>
                </ScrollArea>
            </Drawer>
        </>
    );
});

export default Navbar;
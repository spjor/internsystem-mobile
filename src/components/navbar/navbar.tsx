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
        <Menu trigger="hover" offset={-3} position="bottom-start" shadow="md" width={200}>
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
            
            <Menu.Dropdown>
                {Array.isArray(children) ? children.map((link) => <Menu.Item p={0}>{link}</Menu.Item>) : <Menu.Item p={0}>{children}</Menu.Item>}
            </Menu.Dropdown>
        </Menu>
    );
}

interface NavbarItemProps {
    label: React.ReactNode
    route: string
    children?: NavbarItemProps[]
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

    const renderItem = ({ label, route, children }: NavbarItemProps) => {
        if(!children) {
            return (
                <MantineNavLink 
                    onClick={closeDrawer} 
                    renderRoot={(props) => (
                        <ReactRouterNavLink to={route} {...props}>
                            {label}
                        </ReactRouterNavLink>
                    )} 
                />
            );
        }
    
        return (
            <Menu trigger="hover" offset={-3} position="bottom-start" shadow="md" width={200}>
                <MantineNavLink 
                    onClick={closeDrawer} 
                    renderRoot={(props) => (
                        <Menu.Target>
                            <ReactRouterNavLink to={route} {...props}>
                                {label}
                            </ReactRouterNavLink>
                        </Menu.Target>
                    )} 
                />
                
                <Menu.Dropdown>
                    {children.map((props) => <Menu.Item p={0}>{renderItem(props)}</Menu.Item>)}
                </Menu.Dropdown>
            </Menu>
        );
    }

    const mainItemsProps = [
        { label: "Hovedside", route: "/" },
        { label: "Arrangement", route: "/events" },
        { label: "Frivillige", route: "/users" },
        { label: "Vakt", route: "/shifts" },
        { label: "Rolle", route: "/events" },
        { label: "Informasjon", route: "/information" },
        { label: "Systempanel", route: "/events"}
    ]

    const rightItemsProps = [
        { label: (<Group><Avatar />Profil</Group>), route: "profil", children: [
            { label: "Endre passord", route: "/profil/endre-passord" },
            { label: "Endre personalinfo", route: "/profil/endre-info"},
            { label: (<Button onClick={onClickLogout} fullWidth>Logg ut</Button>), route: "/login" }
        ]}
    ]

    const mainItems = mainItemsProps.map((props) => renderItem(props));
    const rightItems = rightItemsProps.map((props) => renderItem(props));

    return (
        <>
            <Group justify={justifyHeader} px="lg" h="100%">
                <Group h="100%">
                    <KronbarLogoLink size="50" />
                    <Flex direction="row" h="100%" visibleFrom="sm">
                        {mainItems}
                    </Flex>
                </Group>
                    
                <Group h="100%" visibleFrom="sm">
                    {rightItems}
                </Group>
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
                        {mainItems}
                    </Flex>
                    <Divider my="sm" />
                    <Flex px="xs"  direction="column" >
                        {rightItems}
                        <Divider my="sm" />
                    </Flex>
                </ScrollArea>
            </Drawer>
        </>
    );
});

export default Navbar;
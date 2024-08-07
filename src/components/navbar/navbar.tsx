import { Navigate, NavLink as ReactRouterNavLink, useNavigate, } from "react-router-dom";
import { Avatar, Burger, Button, Divider, Drawer, Flex, Group, NavLink as MantineNavLink, Menu, rem, ScrollArea, useMatches } from '@mantine/core';
import React from "react";
import KronbarLogoLink from "../logo/kronbar-logo-link";
import { useDisclosure } from "@mantine/hooks";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";
import { IconChevronDown } from "@tabler/icons-react";

interface NavbarItemProps {
    label: React.ReactNode
    route: string
    children?: NavbarItemProps[]
}

function Navbar() {
    const { isAuthenticated, logout, getPriviledge } = useAuth();
    const navigate = useNavigate();
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
    const justifyHeader = useMatches({ base: 'space-between', sm: 'space-around'});

    if(!isAuthenticated()) {
        return <Navigate to="/login" />;
    }

    const onClickLogout = () => logout().then(() => navigate("/login"));

    const renderItem = ({ label, route, children }: NavbarItemProps) => {
        return (
            <Menu trigger="hover" offset={-3} position="bottom-start" shadow="md"  >
                <MantineNavLink 
                    onClick={closeDrawer} 
                    renderRoot={(props) => (
                        <Menu.Target>
                            <ReactRouterNavLink to={route} {...props}>
                                {label}
                                {children && <IconChevronDown size="0.9rem" stroke={1.5} />}
                            </ReactRouterNavLink>
                        </Menu.Target>
                    )} 
                />
                
                {children && (
                    <Menu.Dropdown>
                        {children.map((props) => <Menu.Item p={0}>{renderItem(props)}</Menu.Item>)}
                    </Menu.Dropdown>
                )} 
            </Menu>
    
        );
    }
    
    const mainItemsProps: NavbarItemProps[] = [
        { label: "Hovedside", route: "/" },
    ]

    if(getPriviledge() >= Priviledge.ShiftLeader) {
        mainItemsProps.push(
            { 
                label: "Arrangement", route: "/events", children: [
                    {label: "Legg til arrangement", route: "/events/new"}
                    
                ] });
    } else {
        mainItemsProps.push({ label: "Arrangement", route: "/events" });
    }


    if(getPriviledge() >= Priviledge.ShiftLeader) {
        mainItemsProps.push(
            { 
                label: "Frivillige", route: "/users", children: [
                    {label: "Legg til ny tøffing", route: "/users/new"}
                    
                ] });
        mainItemsProps.push(
            { 
                label: "Vakter", route: "/shifts", children: [
                    {label: "Legg til ny vakt", route: "/shifts/new"}
                ] 
            });
        
    }

    if(getPriviledge() >= Priviledge.SuperUser) {
        mainItemsProps.push({ 
            label: "Roller", route: "/roles", children: [
                {label: "Legg til ny rolle", route: "/roles/new"}
            ] });
    }

    mainItemsProps.push({ label: "Informasjon", route: "/information" });

    const rightItemsProps = [
        { label: (<Group><Avatar />Profil</Group>), route: "profile", children: [
            { label: "Endre passord", route: "/profile/change-password" },
            { label: "Endre personalinfo", route: "/profile/edit"},
            { label: (<Button onClick={onClickLogout} fullWidth>Logg ut</Button>), route: "/login" }
        ]}
    ]

    const mainItems = mainItemsProps.map((props) => renderItem(props));
    const rightItems = rightItemsProps.map((props) => renderItem(props));

    return (
        <>
            <Group justify={justifyHeader} px="lg" h="100%" w="100vw">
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
}

export default Navbar;
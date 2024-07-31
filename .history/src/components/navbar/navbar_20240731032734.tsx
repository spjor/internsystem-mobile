import { Navigate, NavLink as ReactRouterNavLink, useNavigate } from "react-router-dom";
import { Avatar, Burger, Button, Divider, Drawer, Flex, Group, Menu, rem, ScrollArea, useMatches } from '@mantine/core';
import React from "react";
import KronbarLogoLink from "../logo/kronbar-logo-link";
import { useDisclosure } from "@mantine/hooks";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface NavbarItemProps {
    label: React.ReactNode;
    route?: string; // Made optional
    children?: NavbarItemProps[];
}

const Navbar = React.memo(function Navbar() {
    const { isAuthenticated, logout, getPriviledge } = useAuth();
    const navigate = useNavigate();
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
    const justifyHeader = useMatches({ base: 'space-between', sm: 'space-around' });

    if (!isAuthenticated()) {
        return <Navigate to="/login" />;
    }

    const onClickLogout = () => logout().then(() => navigate("/login"));

    const renderItem = ({ label, route, children }: NavbarItemProps) => {
        if (children) {
            return (
                <Menu trigger="hover" position="bottom-start" shadow="md" width={200}>
                    <Menu.Target>
                        <Button variant="subtle">{label}</Button>
                    </Menu.Target>
                    <Menu.Dropdown>
                        {children.map((childItem, index) => (
                            childItem.route ? (
                                <Menu.Item key={index} component={ReactRouterNavLink} to={childItem.route}>
                                    {childItem.label}
                                </Menu.Item>
                            ) : (
                                <Menu.Item key={index}>
                                    {childItem.label}
                                </Menu.Item>
                            )
                        ))}
                    </Menu.Dropdown>
                </Menu>
            );
        }

        return (
            <Button variant="subtle" component={route ? ReactRouterNavLink : 'div'} to={route || "#"}>
                {label}
            </Button>
        );
    };

    const mainItemsProps = [
        { label: "Hovedside", route: "/" },
        { label: "Arrangement", route: "/events" },
        {
            label: "Frivillige",
            children: [
                { label: "View Users", route: "/users" },
                ...(getPriviledge() >= Priviledge.SuperUser ? [
                    { label: "Legg til ny tøffing", route: "/users/new" }
                ] : [])
            ]
        },
        {
            label: "Roller",
            children: [
                { label: "View Roles", route: "/roles" },
                { label: "Create Role", route: "/roles/new" }
            ]
        },
        { label: "Informasjon", route: "/information" },
        ...(getPriviledge() >= Priviledge.SuperUser ? [
            { label: "Systempanel", route: "/system" }
        ] : [])
    ];

    const rightItemsProps = [
        {
            label: (<Group><Avatar />Profil</Group>), children: [
                { label: "Endre passord", route: "/profile/change-password" },
                { label: "Endre personalinfo", route: "/profile/edit" },
                { label: (<Button onClick={onClickLogout} fullWidth>Logg ut</Button>), route: "/login" }
            ]
        }
    ];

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
                    <Divider />
                    <Flex direction="column" h="100%">
                        {mainItems}
                    </Flex>
                    <Divider my="sm" />
                    <Flex px="xs" direction="column">
                        {rightItems}
                        <Divider my="sm" />
                    </Flex>
                </ScrollArea>
            </Drawer>
        </>
    );
});

export default Navbar;

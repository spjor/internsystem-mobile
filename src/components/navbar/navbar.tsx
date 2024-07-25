import { NavLink as ReactRouterNavLink, } from "react-router-dom";
import { Flex, FlexProps, NavLink as MantineNavLink, Menu, Text } from '@mantine/core';

interface NavbarLinkProps {
    label: string
    to: string
    onClick?: () => void
}

function NavbarLink({ label, onClick, ...other }: NavbarLinkProps) {
    return (
        <MantineNavLink 
            autoContrast 
            variant="subtle"
            onClick={onClick} 
            renderRoot={(props) => 
                <ReactRouterNavLink {...other} {...props}>
                    <Text fw={400}>{label}</Text> 
                </ReactRouterNavLink>
        } />
    );
}

function NavbarLinkMenuTarget({ label, onClick, ...other }: NavbarLinkProps) {
        return (
            <MantineNavLink 
                autoContrast 
                variant="subtle"
                onClick={onClick} 
                renderRoot={(props) => 
                    <Menu.Target>
                        <ReactRouterNavLink {...other} {...props}>
                            <Text fw={400}>{label}</Text> 
                        </ReactRouterNavLink>
                    </Menu.Target>
            } />
        );
}

interface NavbarProps extends FlexProps {
    direction: "column" | "row"
    onNavLinkClick?: () => void
}

export default function Navbar({ onNavLinkClick, ...other }: NavbarProps) {
    return (
        <>
            <Flex {...other}>
                <NavbarLink label="Dashboard" to="/dashboard" onClick={onNavLinkClick} />
                <NavbarLink label="Arrangementer" to="/events" onClick={onNavLinkClick} />

                <Menu trigger="hover" offset={-3} position="bottom-start" shadow="md" width={200}>
                    <NavbarLinkMenuTarget label="Frivillige" to="/users" onClick={onNavLinkClick} />
                    <Menu.Dropdown>
                        <Menu.Item>
                            <NavbarLink label="Legg til ny tøffing" to="/users/new" onClick={onNavLinkClick} />
                        </Menu.Item>
                    </Menu.Dropdown>
                </Menu>

                <Menu trigger="hover" offset={-3} position="bottom-start" shadow="md" width={200}>
                    <NavbarLinkMenuTarget label="Profil" to="/profil" onClick={onNavLinkClick} />
                    <Menu.Dropdown>
                        <Menu.Item>
                            <NavbarLink label="Endre Passord" to="/profil/endre-passord" onClick={onNavLinkClick} />
                        </Menu.Item>
                        <Menu.Item>
                            <NavbarLink label="Endre Personalinfo" to="/profil/endre-info" onClick={onNavLinkClick} />
                        </Menu.Item>
                    </Menu.Dropdown>
                </Menu>

            </Flex>
        </>
    );
}
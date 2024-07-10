import { NavLink as ReactRouterNavLink, } from "react-router-dom";
import { Flex, FlexProps, NavLink as MantineNavLink, Text } from '@mantine/core';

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
                <NavbarLink label="Informasjon" to="/information" onClick={onNavLinkClick}/>
                <NavbarLink label="Frivillige" to="/members" onClick={onNavLinkClick} />
            </Flex>
        </>
    );
}
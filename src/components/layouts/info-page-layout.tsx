import { Paper, Title, Text, Divider, Box, Stack } from "@mantine/core";
import React from "react";
import { Link } from "react-router-dom";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface PageLayoutProps {
    title: string;
    children: React.ReactNode;
    backLink?: React.ReactNode; 
    showAutoBackLink?: boolean;
}

export default function PageLayout({ title, children, backLink, showAutoBackLink = true }: PageLayoutProps) {
    const { getPriviledge } = useAuth();
    
    const hasPrivilege = (requiredPrivilege: Priviledge) => {
        return getPriviledge() >= requiredPrivilege;
    };

    const shouldShowInfoBackLink = showAutoBackLink && 
        location.pathname.startsWith('/information/') && 
        location.pathname !== '/information';

    const autoBackLink = shouldShowInfoBackLink ? (
        <Link 
            to="/information" 
            style={{ 
                color: '#e63946', 
                fontWeight: 'bold', 
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
            }}
        >
            ← Tilbake til Informasjon
        </Link>
    ) : null;

    const displayBackLink = backLink || autoBackLink;

    return (
        <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            padding: '20px',
            width: '100%',
            maxWidth: '100vw',
            overflowX: 'hidden'
        }}>
            <div style={{ width: '100%', maxWidth: '1200px' }}>
                <Box mb="md" style={{ textAlign: 'center', position: 'relative' }}>
                    {displayBackLink && (
                        <>
                            <Box mb="sm" style={{ textAlign: 'left' }} hiddenFrom="sm">
                                {displayBackLink}
                            </Box>
                            
                            <Box style={{ 
                                position: 'absolute', 
                                left: 0, 
                                top: 0
                            }} visibleFrom="sm">
                                {displayBackLink}
                            </Box>
                        </>
                    )}
                    <Title order={2}>{title}</Title>
                    <Divider my="xs" mx="auto" w="min(40%, 200px)" />
                </Box>
                
                <Stack gap="md" hiddenFrom="md">
                    <Paper p="md" radius="md" withBorder>
                        {children}
                    </Paper>
                    
                    <Paper p="md" radius="md" withBorder>
                        <Text size="xl" fw={700} mb="md">INTERN HÅNDBOK</Text>
                        
                        <div>
                            <Text mb="xs" fw={500}>Generelt</Text>
                            <Divider mb="xs" />
                            <Stack gap="xs" component="ul" style={{ listStyleType: 'none', paddingLeft: 0 }}>
                                <li><Link to="/information/introduksjon">Introduksjon/Retningslinjer</Link></li>
                                <li><Link to="/information/generell-info">Generell informasjon</Link></li>
                                <li><Link to="/information/roller">Roller</Link></li>
                                <li><Link to="/information/faq">FAQ</Link></li>
                            </Stack>
                        </div>
                        
                        {hasPrivilege(Priviledge.SuperUser) && (
                            <div style={{ marginTop: '20px' }}>
                                <Text mb="xs" fw={500}>Styret</Text>
                                <Divider mb="xs" />
                                <Stack gap="xs" component="ul" style={{ listStyleType: 'none', paddingLeft: 0 }}>
                                    <li><Link to="/information/styre-møter">Styremøter</Link></li>
                                    <li><Link to="/information/økonomi">Økonomi</Link></li>
                                </Stack>
                            </div>
                        )}
                    </Paper>
                </Stack>
                
                <Box visibleFrom="md">
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                        <div style={{ flex: 3 }}>
                            <Paper p="md" radius="md" withBorder>
                                {children}
                            </Paper>
                        </div>
                        <div style={{
                            flex: 1,
                            padding: '20px',
                            borderRadius: '8px',
                            border: '1px solid #ddd',
                            backgroundColor: '#fff',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                            alignSelf: 'flex-start',
                            position: 'sticky',
                            top: '20px'
                        }}>
                            <Text size="xl" fw={700} mb="md">INTERN HÅNDBOK</Text>
                            
                            <div>
                                <Text mb="xs" fw={500}>Generelt</Text>
                                <Divider mb="xs" />
                                <ul style={{ listStyleType: 'none', padding: 0 }}>
                                    <li><Link to="/information/introduksjon">Introduksjon/Retningslinjer</Link></li>
                                    <li><Link to="/information/generell-info">Generell informasjon</Link></li>
                                    <li><Link to="/information/roller">Roller</Link></li>
                                    <li><Link to="/information/faq">FAQ</Link></li>
                                </ul>
                            </div>
                            
                            {hasPrivilege(Priviledge.SuperUser) && (
                                <div style={{ marginTop: '20px' }}>
                                    <Text mb="xs" fw={500}>Styret</Text>
                                    <Divider mb="xs" />
                                    <ul style={{ listStyleType: 'none', padding: 0 }}>
                                        <li><Link to="/information/styre-møter">Styremøter</Link></li>
                                        <li><Link to="/information/økonomi">Økonomi</Link></li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </Box>
            </div>
        </div>
    );
}
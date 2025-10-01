import { Paper, Title, Text, Divider } from "@mantine/core";
import React from "react";
import { Link } from "react-router-dom";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";

interface PageLayoutProps {
    title: string;
    children: React.ReactNode;
    backLink?: React.ReactNode; 
    showAutoBackLink? : boolean;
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
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
            <div style={{ width: '100%', maxWidth: '1200px' }}>
                <div style={{ marginBottom: '20px', textAlign: 'center', position: 'relative' }}>
                      {displayBackLink && (
                        <div style={{ 
                            position: 'absolute', 
                            left: 0, 
                            top: 0,
                            marginBottom: '10px'
                        }}>
                            {displayBackLink}
                        </div>
                    )}
                    <Title order={2}>{title}</Title>
                    <Divider my="xs" mx="auto" style={{ width: '40%' }} />
                </div>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ flex: 3 }}>
                        <Paper style={{ padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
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
                        <Text size="xl" style={{ marginBottom: '12px', fontWeight: 'bold' }}>INTERN HÅNDBOK</Text>
                       
                        <div>
                            <Text style={{ marginBottom: '8px' }}>Generelt</Text>
                            <hr style={{ borderTop: '1px solid #ddd', margin: '8px 0' }} />
                            <ul style={{ listStyleType: 'none', padding: 0 }}>
                                <li><Link to="/information/introduksjon">Introduksjon/Retningslinjer</Link></li>
                                <li><Link to="/information/generell-info">Generell informasjon</Link></li>
                                <li><Link to="/information/roller">Roller</Link></li>
                                <li><Link to="/information/faq">FAQ</Link></li>
                            </ul>
                        </div>
                       
                        {hasPrivilege(Priviledge.SuperUser) && (
                            <div style={{ marginTop: '20px' }}>
                                <Text style={{ marginBottom: '8px' }}>Styret</Text>
                                <hr style={{ borderTop: '1px solid #ddd', margin: '8px 0' }} />
                                <ul style={{ listStyleType: 'none', padding: 0 }}>
                                    <li><Link to="/information/styre-møter">Styremøter</Link></li>
                                    <li><Link to="/information/økonomi">Økonomi</Link></li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
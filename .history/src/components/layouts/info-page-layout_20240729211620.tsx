import { Paper, Title, Text, Button } from "@mantine/core";
import React from "react";

interface PageLayoutProps {
    title: string;
    children: React.ReactElement;
}

export default function PageLayout({ title, children }: PageLayoutProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
            <div style={{ width: '100%', maxWidth: '1200px' }}>
                <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                    <Title order={2}>{title}</Title>
                </div>
                <div style={{ display: 'flex', gap: '20px' }}>
                    {/* Main Content Area */}
                    <div style={{ flex: 3 }}>
                        <Paper style={{ padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
                            {children}
                        </Paper>
                    </div>
                    {/* Sidebar Area */}
                    <div style={{ flex: 1, padding: '20px', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#fff', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
                        <Text  size="xl" style={{ marginBottom: '12px' }}>INTERN HÅNDBOK</Text>
                        <hr style={{ borderTop: '1px solid #ddd', opacity:0.5, margin: '8px 0' }} />
                        <div>
                            <Text style={{ marginBottom: '8px' }}>Generelt</Text>
                            <hr style={{ borderTop: 'px solid #ddd', margin: '8px 0' }} />
                            <ul style={{ listStyleType: 'none', padding: 0 }}>
                                <li><a href="#link1">Introduksjon/Retningslinjer</a></li>
                                <li><a href="#link2">Generell informasjon</a></li>
                               
                                <li><a href="#link3">Roller</a></li>
                                <li><a href="#link4">FAQ</a></li>
                            </ul>
                        </div>
                        <div style={{ marginTop: '20px' }}>
                            <Text  style={{ marginBottom: '8px' }}>Styret</Text>
                            <hr style={{ borderTop: '1px solid #ddd', margin: '8px 0' }} />
                            <ul style={{ listStyleType: 'none', padding: 0 }}>
                                <li><a href="#link5">Styremøter</a></li>
                                <li><a href="#link6">Økonomi</a></li>
                                <li><a href="#link7">Osv..</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

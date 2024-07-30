import { Paper, Title, Text } from "@mantine/core";
import React from "react";

interface PageLayoutProps {
    title: string;
    children: React.ReactElement;
}

export default function PageLayout({ title, children }: PageLayoutProps) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px', backgroundColor: '#f5f5f5' }}>
            <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', gap: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', padding: '20px' }}>
                
                {/* Main Content Area */}
                <div style={{ flex: 3 }}>
                    <Title order={2} style={{ textAlign: 'left', marginBottom: '20px' }}>
                        {title}
                    </Title>
                    <Paper p={30} radius="md" style={{ marginBottom: '20px' }}>
                        {children}
                    </Paper>
                </div>
                
                {/* Sidebar Area */}
                <div style={{ flex: 1, border: '1px solid #ddd', borderRadius: '8px', padding: '16px', backgroundColor: '#fff' }}>
                    <Text weight={700} size="xl" style={{ marginBottom: '12px' }}>INTERN HÅNDBOK</Text>
                    <div>
                        <Text weight={500} style={{ marginBottom: '8px' }}>Generelt</Text>
                        <ul style={{ listStyleType: 'none', padding: 0 }}>
                            <li><a href="#link1">Introduksjon/Retningslinjer</a></li>
                            <li><a href="#link2">Generell informasjon</a></li>
                            <li><a href="#link3">Roller</a></li>
                            <li><a href="#link4">FAQ</a></li>
                        </ul>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        <Text weight={500} style={{ marginBottom: '8px' }}>Styret</Text>
                        <ul style={{ listStyleType: 'none', padding: 0 }}>
                            <li><a href="#link5">Styremøter</a></li>
                            <li><a href="#link6">Økonomi</a></li>
                            <li><a href="#link7">Osv..</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

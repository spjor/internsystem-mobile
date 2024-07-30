import { Paper, Title } from "@mantine/core";
import React from "react";

interface PageLayoutProps {
    title: string;
    children: React.ReactElement;
}

export default function PageLayout({ title, children }: PageLayoutProps) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px', backgroundColor: '#f5f5f5' }}>
            <div style={{ width: '100%', maxWidth: '1200px', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', marginBottom: '20px' }}>
                <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0' }}>
                    <Title order={2} style={{ textAlign: 'center', marginBottom: '10px' }}>
                        {title}
                    </Title>
                </div>
                <Paper p={30} radius="md" style={{ margin: '20px 0' }}>
                    {children}
                </Paper>
            </div>
        </div>
    );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { Paper, Title } from "@mantine/core";

interface PageLayoutProps {
    title: string;
    children: React.ReactElement;
}

const links = [
    { title: "Introduksjon/Retningslinjer", path: "/information/retningslinjer" },
    { title: "Generell informasjon", path: "/information/generell-info" },
    { title: "Roller", path: "/information/roller" },
    { title: "FAQ", path: "/information/faq" },
    { title: "Styremøter", path: "/information/styre-møter" },
    { title: "Økonomi", path: "/information/økonomi" },
    { title: "Osv..", path: "/information/????" },
];

export default function PageLayout({ title, children }: PageLayoutProps) {
    return (
        <div style={{ display: 'flex', padding: '20px', backgroundColor: '#f5f5f5' }}>
            <div style={{ flex: 1, marginRight: '20px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
                <Title order={2} style={{ textAlign: 'center', margin: '20px 0' }}>
                    {title}
                </Title>
                <Paper p={30} radius="md" style={{ margin: '0 20px' }}>
                    {children}
                </Paper>
            </div>
            <div style={{ width: '300px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
                <h2>INTERN HÅNDBOK</h2>
                <hr />
                <div>
                    {links.map((link) => (
                        <div key={link.path}>
                            <Link to={link.path} style={{ textDecoration: 'none', color: '#1E90FF' }}>
                                {link.title}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

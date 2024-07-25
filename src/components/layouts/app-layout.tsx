import { Outlet } from 'react-router-dom';
import { AppShell } from '@mantine/core';
import Navbar from '../navbar/navbar';

export default function AppLayout() {
    return (
        <AppShell
            header={{ height: "60" }}
            padding="lg"
        >
            <AppShell.Header >
                <Navbar />
            </AppShell.Header>

            <AppShell.Navbar>
                
            </AppShell.Navbar>
            
            <AppShell.Main >
                <Outlet />
            </AppShell.Main >
        </AppShell>
    );
}

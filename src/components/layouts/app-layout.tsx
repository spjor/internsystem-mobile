import { Outlet } from 'react-router-dom';
import { AppShell, Center, Loader } from '@mantine/core';
import Navbar from '../navbar/navbar';
import React from 'react';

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
                <React.Suspense fallback={<Center><Loader /></Center>}>
                    <Outlet />
                </React.Suspense>
                
            </AppShell.Main >
        </AppShell>
    );
}

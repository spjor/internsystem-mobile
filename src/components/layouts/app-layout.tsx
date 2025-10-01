import { Outlet } from 'react-router-dom';
import { AppShell, Center, Loader } from '@mantine/core';
import Navbar from '../navbar/navbar';
import React from 'react';

export default function AppLayout() {
    return (
        <AppShell
            header={{ height: 60 }}
            padding="xs"
        >
            <AppShell.Header>
                <Navbar />
            </AppShell.Header>
           
            <AppShell.Main style={{ overflowX: 'hidden' }}>
                <React.Suspense fallback={<Center><Loader /></Center>}>
                    <Outlet />
                </React.Suspense>
            </AppShell.Main>
        </AppShell>
    );
}
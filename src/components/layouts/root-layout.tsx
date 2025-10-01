import { Center, Loader } from '@mantine/core';
import React from 'react';
import { Outlet } from 'react-router-dom';

export default function RootLayout() {
    return (
        <div style={{ maxWidth: '100vw', overflowX: 'hidden' }}>
            <React.Suspense fallback={<Center><Loader /></Center>}>
                <Outlet />
            </React.Suspense>
        </div>
    );
}
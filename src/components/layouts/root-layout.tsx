import { Center, Loader } from '@mantine/core';
import React from 'react';
import { Outlet } from 'react-router-dom';

export default function RootLayout() {
    return (
        <React.Suspense fallback={<Center><Loader /></Center>}>
            <Outlet />
        </React.Suspense>
    );
}

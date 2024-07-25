import AuthProvider from 'src/lib/auth-provider';
import { MantineProvider } from '@mantine/core';
import theme from 'src/theme';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './config/react-query';
import React from 'react';
import router from 'src/router';
import { RouterProvider } from 'react-router-dom';

export default function App() {
    return (
        <React.Suspense fallback={<>...</>}>
            <MantineProvider theme={theme}>
                <QueryClientProvider client={queryClient}>
                    <AuthProvider>
                        <RouterProvider router={router} />
                    </AuthProvider>
                </QueryClientProvider>
            </MantineProvider>
        </React.Suspense>
    );
}

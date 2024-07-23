import AuthProvider from 'src/lib/auth-provider';
import { MantineProvider } from '@mantine/core';
import Router from 'src/router';
import { theme } from 'src/theme';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './config/react-query';

export default function App() {
    return (
        <MantineProvider theme={theme}>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <Router />
                </AuthProvider>
            </QueryClientProvider>
        </MantineProvider>
    );
}

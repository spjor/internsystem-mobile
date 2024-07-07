import AuthProvider from 'src/lib/auth-provider';
import { MantineProvider } from '@mantine/core';
import Router from 'src/router';
import { theme } from 'src/theme';

export default function App() {
    return (
        <MantineProvider theme={theme}>
            <AuthProvider>
                <Router />
            </AuthProvider>
        </MantineProvider>
    );
}

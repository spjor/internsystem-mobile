import AuthProvider from 'src/lib/auth-provider';
import { MantineProvider } from '@mantine/core';
import theme from 'src/theme';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './lib/react-query';
import router from 'src/router';
import { RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

export default function App() {
    return (
        <MantineProvider theme={theme}>
            <QueryClientProvider client={queryClient}>
                <ToastContainer
                  position="bottom-right"
                        autoClose={3000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover />
                <AuthProvider>
                    <RouterProvider router={router} />
                </AuthProvider>
            </QueryClientProvider>
        </MantineProvider>
    );
}

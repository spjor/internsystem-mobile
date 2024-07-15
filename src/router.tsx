import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppLayout from 'src/components/layouts/app-layout';
import RootLayout from 'src/components/layouts/root-layout';

const Login = React.lazy(() => import('src/routes/login'));
const Dashboard = React.lazy(() => import('src/routes/dashboard'));
const Information = React.lazy(() => import('src/routes/information'));
const Events = React.lazy(() => import('src/routes/events'));
const Members = React.lazy(() => import('src/routes/members/members'));
const CreateMember = React.lazy(() => import('src/routes/members/create-member'));

export default function Router() {
    return (
        <React.Suspense fallback={<>...</>}>
            <BrowserRouter>
                <Routes>
                    <Route element={<RootLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route element={<AppLayout />}>
                            <Route index element={<Dashboard />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/information" element={<Information />} />
                            <Route path="/events" element={<Events />} />
                            <Route path="/members">
                                <Route index element={<Members />} />
                                <Route path="create" element={<CreateMember />} />
                            </Route>
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </React.Suspense>
    );
}

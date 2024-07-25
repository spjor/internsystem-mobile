import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppLayout from 'src/components/layouts/app-layout';
import RootLayout from 'src/components/layouts/root-layout';


const Login = React.lazy(() => import('src/routes/login/login'));
const Dashboard = React.lazy(() => import('src/routes/dashboard/dashboard'));
const Events = React.lazy(() => import('src/routes/events/events'));
const NewEvent = React.lazy(() => import('src/routes/events/new-event'));
const Users = React.lazy(() => import('src/routes/users/users'));
const NewUser = React.lazy(() => import('src/routes/users/new-user'));
const Profil = React.lazy(() => import('src/routes/profil/profil'));
const EndrePass = React.lazy(() => import('src/routes/profil/endre-passord'));
const EndreInfo = React.lazy(() => import('src/routes/profil/endre-info'));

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
                            <Route path="/events">
                                <Route index element={<Events />} />
                                <Route path="new" element={<NewEvent />} />
                            </Route>
                            <Route path="/users">
                                <Route index element={<Users />} />
                                <Route path="new" element={<NewUser />} />
                            </Route>

                            <Route path="/profil">
                                 <Route index element={<Profil />} />
                                 <Route path="endre-passord" element={<EndrePass />} />
                                 <Route path="endre-info" element={<EndreInfo/>} />
                            </Route>
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </React.Suspense>
    );
}

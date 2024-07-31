import React, { Suspense } from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import AppLayout from 'src/components/layouts/app-layout';
import RootLayout from 'src/components/layouts/root-layout';
import ProtectedRoute from './routes/protected-route';
import Priviledge from './types/priviledge';

const Login = React.lazy(() => import('src/routes/login/login'));

const Posts = React.lazy(() => import('src/routes/posts/posts'));

const ViewEvents = React.lazy(() => import('src/routes/events/view-events'));
const NewEvent = React.lazy(() => import('src/routes/events/new-event'));

const ViewUsers = React.lazy(() => import('src/routes/users/view-users'));
const NewUser = React.lazy(() => import('src/routes/users/new-user'));

const NewShift = React.lazy(() => import('src/routes/shifts/new-shift'));

/**
 * Role routes
 */

const ViewRoles = React.lazy(() => import('src/routes/roles/roles'));
const NewRole = React.lazy(() => import('src/routes/roles/new-role'));

/**
 * Information routes
 */

const Information = React.lazy(() => import('src/routes/information/information'));
const Retningslinjer = React.lazy(() => import('src/routes/information/introduksjon'));
const GenerellInfo = React.lazy(() => import('src/routes/information/generell-info'));
const RollerInfo = React.lazy(() => import('src/routes/information/roller'));
const FAQInfo = React.lazy(() => import('src/routes/information/faq'));
const StyreInfo = React.lazy(() => import('src/routes/information/styre-møter'));
const ØkonomiInfo = React.lazy(() => import('src/routes/information/økonomi'));
const OsvInfo = React.lazy(() => import('src/routes/information/osv'));

/**
 * Profile routes
 */

const Profile = React.lazy(() => import('src/routes/profile/profile'));
const ChangePassword = React.lazy(() => import('src/routes/profile/change-password'));
const EditProfile = React.lazy(() => import('src/routes/profile/edit-profile'));

const routes = createRoutesFromElements(
    <Route element={<RootLayout />}>
        <Route path={"/login"} element={<Login />} />

        <Route element={
            <ProtectedRoute allowed={Priviledge.Ordinary} redirect='/login'>
                <AppLayout />
            </ProtectedRoute>
        }>
            <Route index element={<Posts />} />
            
            <Route path="/events">
                <Route index element={<ViewEvents />} />
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <NewEvent />
                    </ProtectedRoute>
                } />
            </Route>
            
            <Route path="/users">
                <Route index element={
                    <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <ViewUsers />
                    </ProtectedRoute>
                } />
                <Route path="new" element={
                     <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <NewUser />
                    </ProtectedRoute>
                } />
            </Route>

            <Route path="/shifts">
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <NewShift />
                    </ProtectedRoute> 
                } />
            </Route>

            <Route path="/roles">
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <ViewRoles />
                    </ProtectedRoute>
                } />
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser}>
                        <NewRole />
                    </ProtectedRoute>
                } />
            </Route>

            <Route path="/information">
                <Route index element={<Suspense fallback={<div>Loading...</div>}><Information /></Suspense>} />
                <Route path="introduksjon" element={<Suspense fallback={<div>Loading...</div>}><Retningslinjer /></Suspense>} />
                <Route path="generell-info" element={<Suspense fallback={<div>Loading...</div>}><GenerellInfo /></Suspense>} />
                <Route path="roller" element={<Suspense fallback={<div>Loading...</div>}><RollerInfo /></Suspense>} />
                <Route path="faq" element={<Suspense fallback={<div>Loading...</div>}><FAQInfo /></Suspense>} />
                <Route path="styre-møter" element={<Suspense fallback={<div>Loading...</div>}><StyreInfo /></Suspense>} />
                <Route path="økonomi" element={<Suspense fallback={<div>Loading...</div>}><ØkonomiInfo /></Suspense>} />
                <Route path="osv" element={<Suspense fallback={<div>Loading...</div>}><OsvInfo /></Suspense>} />
            </Route>

            <Route path="/profile">
                <Route index element={<Profile />} />
                <Route path="change-password" element={<ChangePassword />} />
                <Route path="edit" element={<EditProfile />} />
            </Route>
        </Route>
    </Route>
);

const router = createBrowserRouter(routes);

export default router;

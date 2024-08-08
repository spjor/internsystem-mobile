import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import AppLayout from 'src/components/layouts/app-layout';
import RootLayout from 'src/components/layouts/root-layout';
import ProtectedRoute from './routes/protected-route';
import Priviledge from './types/priviledge';
import PageLayout from './components/layouts/info-page-layout';

const Login = React.lazy(() => import('src/routes/login/login'));

const ViewPosts = React.lazy(() => import('src/routes/posts/view-posts'));
const NewPost = React.lazy(() => import('src/routes/posts/new-post'));

const ViewEvents = React.lazy(() => import('src/routes/events/view-events'));
const NewEvent = React.lazy(() => import('src/routes/events/new-event'));

const ViewUsers = React.lazy(() => import('src/routes/users/view-users'));
const NewUser = React.lazy(() => import('src/routes/users/new-user'));


/**
 * Shift routes
 */

const ViewShifts = React.lazy(() => import('src/routes/shifts/view-shift'));
const NewShift = React.lazy(() => import('src/routes/shifts/new-shift'));

/**
 * Role routes
 */

const ViewRoles = React.lazy(() => import('src/routes/roles/view-roles'));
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

/**
 * Phone Recovery routes
 */
const RequestPasswordReset = React.lazy(() => import('src/routes/recovery/request-password'));
const ResetPassword = React.lazy(() => import('src/routes/recovery/password-reset'));

const routes = createRoutesFromElements(
    <Route element={<RootLayout />}>
        <Route path={"/login"} element={<Login />} />

        <Route element={
            <ProtectedRoute allowed={Priviledge.Ordinary} redirect='/login'>
                <AppLayout />
            </ProtectedRoute>
        }>
            <Route index element={<ViewPosts />} />

            <Route path="/posts">
                <Route index element={<ViewPosts />} />
                <Route path="new" element={<NewPost />} />
            </Route>
            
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
                <Route index element={<ViewShifts />} /> 
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <NewShift />
                    </ProtectedRoute>
                } />
            </Route>
            <Route path="/roles">
                <Route index element={<ViewRoles/>}/>
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser}>
                        <NewRole />
                    </ProtectedRoute>
                } />
            </Route>

            <Route path="/information" element={<PageLayout title="Informasjon" children={undefined} />}>
               
                <Route index element={<Information />}/>
                <Route path="introduksjon" element={<Retningslinjer />} />
                <Route path="generell-info" element={<GenerellInfo />} />
                <Route path="roller" element={<RollerInfo />} />
                <Route path="faq" element={<FAQInfo />} />
                <Route path="styre-møter" element={<StyreInfo />} />
                <Route path="økonomi" element={<ØkonomiInfo />} />
                <Route path="osv" element={<OsvInfo />} />
            </Route>

            <Route path="/profile">
                <Route index element={<Profile />} />
                <Route path="change-password" element={<ChangePassword />} />
                <Route path="edit" element={<EditProfile />} />
            </Route>
        </Route>

        <Route path="/request-reset-password" element={<RequestPasswordReset />} />
        <Route path="/reset-password" element={<ResetPassword />} />
    </Route>
);

const router = createBrowserRouter(routes);

export default router;

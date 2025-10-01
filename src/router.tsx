import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import AppLayout from 'src/components/layouts/app-layout';
import RootLayout from 'src/components/layouts/root-layout';
import ProtectedRoute from './routes/protected-route';
import Priviledge from './types/priviledge';
import { createInformationRoutes } from './routes/information/component/information-navigation';


const Login = React.lazy(() => import('src/routes/login/login'));

const ViewPosts = React.lazy(() => import('src/routes/hovedside'));
const NewPost = React.lazy(() => import('src/routes/posts/new-post'));

const ViewEvents = React.lazy(() => import('src/routes/events/view-events'));
const NewEvent = React.lazy(() => import('src/routes/events/new-event'));

const ViewUsers = React.lazy(() => import('src/routes/users/view-users'));
const NewUser = React.lazy(() => import('src/routes/users/new-user'));


/**
 * Event Template routes
 */

const ViewEventTemplate = React.lazy(() => import('src/routes/event-templates/view-event-template'));
const NewEventTemplate = React.lazy(() => import('src/routes/event-templates/new-event-template'));

/**
 * Role routes
 */

const ViewRoles = React.lazy(() => import('src/routes/roles/view-roles'));
const NewRole = React.lazy(() => import('src/routes/roles/new-role'));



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
            
            <Route path="/users" element={
                <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                
                </ProtectedRoute>
            }>
                <Route index element={<ViewUsers />} />
                <Route path="new" element={<NewUser />} />
            </Route>

            <Route path="/event-templates" element={
                <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                    
                </ProtectedRoute>
            }>
                <Route index element={<ViewEventTemplate />} /> 
                <Route path="new" element={
                    <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                        <NewEventTemplate />
                    </ProtectedRoute>
                } />
            </Route>

            <Route path="/roles" element={
                <ProtectedRoute allowed={Priviledge.SuperUser} redirect='/'>
                </ProtectedRoute>
            }>
                <Route index element={<ViewRoles/>}/>
                <Route path="new" element={<NewRole />} />
            </Route>

           <Route path="/information">
           {createInformationRoutes()}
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

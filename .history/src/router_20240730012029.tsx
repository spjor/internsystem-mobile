import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import AppLayout from 'src/components/layouts/app-layout';
import RootLayout from 'src/components/layouts/root-layout';


const Login = React.lazy(() => import('src/routes/login/login'));
const Posts = React.lazy(() => import('src/routes/posts/posts'));
const Events = React.lazy(() => import('src/routes/events/events'));
const NewEvent = React.lazy(() => import('src/routes/events/new-event'));
const Users = React.lazy(() => import('src/routes/users/users'));
const NewUser = React.lazy(() => import('src/routes/users/new-user'));
const Information = React.lazy(() => import('src/routes/information/information'))
const GenerellInfo = React.lazy(() => import('src/routes/information/generell-info'))
const Profil = React.lazy(() => import('src/routes/profil/profil'));
const EndrePass = React.lazy(() => import('src/routes/profil/endre-passord'));
const EndreInfo = React.lazy(() => import('src/routes/profil/endre-info'));
const NewShift = React.lazy(() => import('src/routes/shift/new-shift'));
const NewRole = React.lazy(() => import('src/routes/role/new-role'));

const routes = createRoutesFromElements(
    <Route element={<RootLayout />}>
        <Route path="/login" element={<Login />} />
        <Route element={<AppLayout />}>
            <Route index element={<Posts />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/events">
                <Route index element={<Events />} />
                <Route path="new" element={<NewEvent />} />
            </Route>
            <Route path="/users">
                <Route index element={<Users />} />
                <Route path="new" element={<NewUser />} />
                
            <Route path="/shifts">
                <Route path="new" element={<NewShift />} />
            </Route>

            <Route path="/roles">
                <Route path="new" element={<NewRole />} />
            </Route>
            </Route>
            <Route path="/information">
                 <Route index element={<Information/>} /> 
                 <Route path="introduksjon" index element={<GenerellInfo />} />
                 <Route path="generell-info" index element={<GenerellInfo />} />
                 <Route path="roller" index element={<GenerellInfo />} />
                 <Route path="faq" index element={<GenerellInfo />} />
                 <Route path="styre-møter" index element={<GenerellInfo />} />
                 <Route path="økonomi" index element={<GenerellInfo />} />
                 <Route path="??????" index element={<GenerellInfo />} />
               </Route>
            <Route path="/profil">
                <Route index element={<Profil />} />
                <Route path="endre-passord" element={<EndrePass />} />
                <Route path="endre-info" element={<EndreInfo/>} />
            </Route>
        </Route>
    </Route>
);

const router = createBrowserRouter(routes);

export default router;


import 'src/index.css'
import '@fontsource/roboto';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AuthProvider from 'src/lib/auth-provider';
import RootLayout from 'src/components/layouts/root-layout';
import InsiderLayout from 'src/components/layouts/insider-layout';

import React from 'react';

const Login = React.lazy(() => import('src/routes/login/login'))
const Dashboard = React.lazy(() => import('src/routes/dashboard/dashboard'))
const Information = React.lazy(() => import('src/routes/information/information'))
const Events = React.lazy(() => import('src/routes/events/events'))
const Volunteers = React.lazy(() => import('src/routes/volunteers/volunteers'))

export default function App() {  
  return (
    <BrowserRouter>
      <AuthProvider>
      <React.Suspense  fallback={<>...</>}>
        <RootLayout>
          <Routes>
            <Route path='/login' element={<Login />} />  
            <Route element={<InsiderLayout/>}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/information" element={<Information />} />
              <Route path="/events" element={<Events />} />
              <Route path="/volunteers" element={<Volunteers />} />
            </Route>
          </Routes>
        </RootLayout>
        </React.Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

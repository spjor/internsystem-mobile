import 'src/index.css'
import '@fontsource/roboto';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Information from 'src/routes/information/information';
import AuthProvider from 'src/lib/auth-provider';
import Login from 'src/routes/login/login';
import RootLayout from 'src/components/layouts/root-layout';
import InsiderLayout from 'src/components/layouts/insider-layout';
import Events from 'src/routes/events/events';
import Volunteers from 'src/routes/volunteers/volunteers';
import Dashboard from 'src/routes/dashboard/dashboard';

export default function App() {  
  return (
    <BrowserRouter>
      <AuthProvider>
        <RootLayout>
          <Routes>
            <Route path='/login' element={<Login />} />  
            <Route element={<InsiderLayout/>}>
              <Route index element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/information" element={<Information />} />
              <Route path="/events" element={<Events />} />
              <Route path="/volunteers" element={<Volunteers />} />
            </Route>
          </Routes>
        </RootLayout>
      </AuthProvider>
    </BrowserRouter>
  );
}

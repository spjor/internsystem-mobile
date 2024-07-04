import 'src/index.css'
import '@fontsource/roboto';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Information from './routes/information/information';
import AuthProvider from './lib/auth-provider';
import Login from './routes/login/login';
import RootLayout from './components/layouts/root-layout';
import InsiderLayout from './components/layouts/insider-layout';
import Events from './routes/events/events';
import Volunteers from './routes/volunteers/volunteers';
import Dashboard from './routes/dashboard/dashboard';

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

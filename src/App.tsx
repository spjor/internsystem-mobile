import 'src/index.css'
import '@fontsource/roboto';
import Login from 'src/pages/login/Login';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Dashboard from 'src/pages/dashboard/Dashboard';
import PrivateRoutes from 'src/components/PrivateRoutes';

function App() {  
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route element={<PrivateRoutes isAllowed={true} redirectPath='/login' />}>
              <Route path="/" element={<Dashboard />} />
            </Route>
            <Route path='/login' element={<Login />} />  
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
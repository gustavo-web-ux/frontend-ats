// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginCorporativo from './modules/corp/pages/Login';
import LoginCandidato from './modules/ext/pages/LoginCandidato'; // o LoginExterno
import Inicio from './pages/Inicio';
import InicioCandidato from './modules/ext/pages/InicioCandidato';
import Usuarios from './modules/corp/pages/Usuarios';
import Config from './pages/Config';
import Tenants from './modules/corp/pages/Tenants';
import VacantesPublicas from './modules/ext/pages/VacantesPublicas';
import PrivateRoute from './components/PrivateRoute';
import PrivateRouteExt from './components/PrivateRouteExt'; // para candidatos
import AppLayout from './modules/corp/layout/AppLayout';
import CandidatoLayout from './modules/ext/layout/CandidatoLayout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={2400} />
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login/corp" element={<LoginCorporativo />} />
        <Route path="/login" element={<LoginCandidato />} />
        <Route path="/vacantes" element={<VacantesPublicas />} />

        {/* Rutas protegidas para usuarios corporativos */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <AppLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="inicio" replace />} />
          <Route path="inicio" element={<Inicio />} />
          <Route path="config" element={<Config />} />
          <Route path="usuarios" element={<Usuarios />} />
          <Route path="tenants" element={<Tenants />} />
          {/* Aquí más rutas internas corporativas */}
        </Route>

        {/* Rutas protegidas para candidatos */}
        {/* Ejemplo: rutas bajo /candidato */}
        <Route path="/candidato/*" element={
          <PrivateRouteExt>
            <CandidatoLayout />
          </PrivateRouteExt>
        }>
          <Route index element={<Navigate to="inicio" replace />} />
          <Route path="inicio" element={<InicioCandidato />} /> {/* ✅ CAMBIO AQUÍ */}
        </Route>


        {/* Ruta fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;


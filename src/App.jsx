// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginCorporativo from './modules/corp/pages/Login';
import LoginCandidato from './modules/ext/pages/LoginCandidato'; // o LoginExterno
import Inicio from './pages/Inicio';
import InicioCandidato from './modules/ext/pages/InicioCandidato';
import CandidatoVacantes from './modules/ext/pages/CandidatoVacantes';
import Usuarios from './modules/corp/pages/Usuarios';
import Config from './pages/Config';
import PostulacionVacante from './modules/ext/pages/PostulacionVacante';
import Tenants from './modules/corp/pages/Tenants';
import Cargos from './modules/corp/pages/Cargos';
import PreguntasCargo from './modules/corp/pages/PreguntasCargo';
import VacantesCorporativas from './modules/corp/pages/VacantesCorporativas';
import VacantesPublicas from './modules/ext/pages/VacantesPublicas';
import RespondePreguntas from './modules/ext/pages/RespondePreguntas';
import RegistroCandidato from './modules/ext/pages/RegistroCandidato';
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
        <Route path="/registro" element={<RegistroCandidato />} />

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
          <Route path="cargos" element={<Cargos />} />
          <Route path="cargos/:cargoId/preguntas" element={<PreguntasCargo />} />
          <Route path="vacantesResult" element={<VacantesCorporativas />} />
          {/* <Route path="vacantes/:id/resumen" element={<VacanteResumen />} /> si la creás después */}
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
          <Route path="vacancias" element={<CandidatoVacantes />} /> {/* ✅ CAMBIO AQUÍ */}
          <Route path="config" element={<Config />} /> {/* ✅ CAMBIO AQUÍ */}
          <Route path="postular/:vacanteId" element={<PostulacionVacante />} />
          <Route path="responder/:vacanteId" element={<RespondePreguntas />} />
        </Route>


        {/* Ruta fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;


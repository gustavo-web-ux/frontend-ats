import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentCandidato } from '../services/candidatosService'; // nuevo servicio

export default function PrivateRouteCandidato({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const candidato = await getCurrentCandidato();
        setIsAuthenticated(!!candidato);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  if (loading) return null;

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

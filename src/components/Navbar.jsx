import { Menu, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { logoutUser } from '../services/authService';
import { logoutCandidato } from '../services/candidatosService';
import { getCurrentUser } from '../services/authService';
import { getCurrentCandidato } from '../services/candidatosService';

export default function Navbar({ onToggleSidebar }) {
    const [navbarTitle, setNavbarTitle] = useState('Sistema Reclutamiento'); // valor por defecto

    useEffect(() => {
        const fetchUser = async () => {
            let user = null;

            // Primero intenta obtener usuario corporativo
            try {
                user = await getCurrentUser();
            } catch (err) {
                // Si falla, intenta candidato
                try {
                    user = await getCurrentCandidato();
                } catch (err) {
                    console.error('No hay usuario autenticado');
                }
            }

            if (!user) return; // no autenticado

            // Setea el título según tipo de usuario
            if (user.tipoUsuario === 'corporativo' && !user.isSuperAdmin) {
                setNavbarTitle(user.tenantName || user.tenantSlug || 'Mi Empresa');
            } else {
                setNavbarTitle('Sistema Reclutamiento');
            }
        };

        fetchUser();
    }, []);


    const handleLogout = async () => {
        const tipo = localStorage.getItem('tipoUsuario');
        if (tipo === 'candidato') {
            await logoutCandidato(); // Redirige a /login
        } else {
            await logoutUser(); // Redirige a /login/corp
        }
    };

    return (
        <div className="navbar">
            <button onClick={onToggleSidebar} className="menu-button" aria-label="Toggle sidebar">
                <Menu size={24} />
            </button>

            <span className="navbar-title">{navbarTitle}</span>

            <div style={{ flex: 1 }} />

            <button onClick={handleLogout} className="logout-button" title="Cerrar sesión">
                <span>Cerrar sesión</span><LogOut size={22} />
            </button>
        </div>
    );
}

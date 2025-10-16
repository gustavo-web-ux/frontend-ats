import { Menu, LogOut } from 'lucide-react';
import { logoutUser } from '../services/authService';
import { logoutCandidato } from '../services/candidatosService';

export default function Navbar({ onToggleSidebar }) {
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
            <span className="navbar-title">Mi Aplicación</span>

            <div style={{ flex: 1 }} />

            <button onClick={handleLogout} className="logout-button" title="Cerrar sesión">
                <span>Cerrar sesión</span><LogOut size={22} />
            </button>
        </div>
    );
}

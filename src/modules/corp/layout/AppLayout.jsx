// src/components/Layout/AppLayout.jsx
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import Navbar from '../../../components/Navbar';
import { getCurrentUser } from '../../../services/authService'; // 👈 Asegúrate que esta ruta sea correcta
import '../../styles/Layout.css';

export default function AppLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [user, setUser] = useState(null); // 👈 Estado para guardar datos del usuario

    const toggleSidebar = () => {
        setCollapsed(prev => !prev);
    };

    useEffect(() => {
        async function fetchUser() {
            try {
                const userData = await getCurrentUser();
                setUser(userData);
            } catch (error) {
                console.error('Error obteniendo usuario:', error.message);
                // Podés redirigir al login si querés
            }
        }

        fetchUser();
    }, []);

    // ⏳ Mostrar loading mientras no se carga el usuario
    if (!user) {
        return <div>Cargando...</div>;
    }

    return (
        <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
            <Sidebar collapsed={collapsed} userRoles={user.roles} /> {/* 👈 Aquí se pasan los roles */}
            <div className="main-content">
                <Navbar onToggleSidebar={toggleSidebar} />
                <div className="page-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

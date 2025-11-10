// src/components/Layout/AppLayout.jsx
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import Navbar from '../../../components/Navbar';
//import { getCurrentUser } from '../../../services/authService'; // 👈 Asegúrate que esta ruta sea correcta
import '../../styles/Layout.css';
import { validateSession } from '../../../services/authService'; // 👈 Usar /auth/validate

export default function AppLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [user, setUser] = useState(null); // 👈 Estado para guardar datos del usuario

    const toggleSidebar = () => {
        setCollapsed(prev => !prev);
    };

    // useEffect(() => {
    //     async function fetchUser() {
    //         try {
    //             const userData = await getCurrentUser();
    //             setUser(userData);
    //         } catch (error) {
    //             console.error('Error obteniendo usuario:', error.message);
    //             // Podés redirigir al login si querés
    //         }
    //     }

    //     fetchUser();
    // }, []);

    useEffect(() => {
        async function fetchUser() {
            try {
                const userData = await validateSession();

                if (!userData) {
                    throw new Error('Usuario no válido');
                }

                setUser(userData);

                // ✅ Guardar tipoUsuario si existe
                if (userData.tipoUsuario) {
                    localStorage.setItem('tipoUsuario', userData.tipoUsuario);
                }

                console.log('Usuario cargado en AppLayout:', userData);
            } catch (error) {
                console.error('Sesión inválida al cargar AppLayout:', error.message);
                window.location.href = '/login/corp';
            }
        }

        fetchUser();

        // 🔁 Validación periódica del token
        const interval = setInterval(async () => {
            try {
                await validateSession(); // valida sin guardar
            } catch (error) {
                console.warn('Token expirado. Redirigiendo al login...');
                window.location.href = '/login/corp';
            }
        }, 30000);

        return () => clearInterval(interval);
    }, []);


    // ⏳ Mostrar loading mientras no se carga el usuario
    if (!user) {
        return <div>Cargando...</div>;
    }

    return (
        <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
            <Sidebar collapsed={collapsed} userRoles={user.roles} tipoUsuario={user.tipoUsuario} />
            <div className="main-content">
                <Navbar onToggleSidebar={toggleSidebar} />
                <div className="page-content">
                    <Outlet context={{ user }} /> 
                </div>
            </div>
        </div>
    );
}

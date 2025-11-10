// src/components/Layout/CandidatoLayout.jsx
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import Navbar from '../../../components/Navbar';
import { getCurrentCandidato } from '../../../services/candidatosService';
import '../../styles/Layout.css';

export default function CandidatoLayout() {
    const [candidato, setCandidato] = useState(null);
    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => {
        setCollapsed(prev => !prev);
    };

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getCurrentCandidato();
                //console.log("✅ Candidato logueado:", data);
                setCandidato(data);
            } catch (error) {
                console.error("❌ Error obteniendo candidato:", error.message);
            }
        }

        fetchData();
    }, []);

    if (!candidato) return <div>Cargando...</div>;

    return (
        <div className={`layout ${collapsed ? 'collapsed' : ''}`}>
            <Sidebar collapsed={collapsed} userRoles={['candidato']} tipoUsuario={candidato.tipoUsuario} />

            <div className="main-content">
                <Navbar onToggleSidebar={toggleSidebar} />
                <div className="page-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

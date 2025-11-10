// src/components/Layout/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';
import { getMenuItems } from './menuItems'; // Ajusta ruta si es necesario

export default function Sidebar({ collapsed, userRoles = [], tipoUsuario = 'corporativo' }) {
    const location = useLocation();

    const menuItems = getMenuItems(tipoUsuario);

    const visibleItems = menuItems.filter(item => {
        // Si no tiene restricciones → visible para todos
        if (!item.allowedRoles || item.allowedRoles.length === 0) return true;

        // 🔽 Normaliza ambos arrays a minúsculas para comparar sin errores
        const allowed = item.allowedRoles.map(r => r.toLowerCase());
        const user = userRoles.map(r => r.toLowerCase());

        //console.log('Comparando roles:', { allowed, user });

        return allowed.some(role => user.includes(role));
    });

    //console.log('visibleItems:', visibleItems);

    return (
        <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <ul>
                {visibleItems.map(item => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`sidebar-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} />
                            {!collapsed && <span className="opciones">{item.label}</span>}
                        </Link>
                    );
                })}
            </ul>
        </div>
    );
}

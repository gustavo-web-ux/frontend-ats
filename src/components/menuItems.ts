// src/components/Layout/menuItems.ts
import { Home, Settings, Users, Handshake, type LucideIcon } from 'lucide-react'; // 👈 Importa el tipo

export interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon; // 👈 Aquí el cambio
  allowedRoles?: string[];
}

export const menuItems: MenuItem[] = [
  {
    label: 'Inicio',
    path: '/inicio',
    icon: Home,
    //allowedRoles: ['SUPERADMIN', 'USER', 'INVITADO']
  },
  {
    label: 'Clientes',
    path: '/tenants',
    icon: Handshake,
    allowedRoles: ['SUPERADMIN'],
  },
  {
    label: 'Usuarios',
    path: '/usuarios',
    icon: Users,
    allowedRoles: ['SUPERADMIN'],
  },
  {
    label: 'Configuración',
    path: '/config',
    icon: Settings,
    //allowedRoles: ['ADMIN']
  }
];

// src/components/menuItems.ts
import { Home, Settings, Users, Handshake, BriefcaseBusiness, Briefcase, type LucideIcon } from 'lucide-react';

export interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
  allowedRoles?: string[];
}

export function getMenuItems(tipoUsuario: 'corporativo' | 'candidato'): MenuItem[] {
  if (tipoUsuario === 'corporativo') {
    return [
      {
        label: 'Inicio',
        path: '/inicio',
        icon: Home,
      },
      {
        label: 'Clientes',
        path: '/tenants',
        icon: Handshake,
        allowedRoles: ['SUPERADMIN'],
      },
      {
        label: 'Vacantes',
        path: '/vacantesResult',
        icon: Briefcase,
        allowedRoles: ['SUPERADMIN', 'ADMIN', 'RECLUTADOR'],
      },

      // {
      //   label: 'Cargos',
      //   path: '/tenants',
      //   icon: Handshake,
      //   allowedRoles: ['SUPERADMIN'],
      // },
      {
        label: 'Usuarios',
        path: '/usuarios',
        icon: Users,
        allowedRoles: ['SUPERADMIN', 'ADMIN'],
      },
      {
        label: 'Cargos',
        path: '/cargos',
        icon: Briefcase,
        allowedRoles: ['SUPERADMIN', 'ADMIN', 'RECLUTADOR'],
      },
      // {
      //   label: 'Configuración',
      //   path: '/config',
      //   icon: Settings,
      // }
    ];
  } else {
    // Menú para candidatos
    return [
      {
        label: 'Inicio',
        path: '/candidato/inicio',
        icon: Home,
      },
      {
        label: 'Vacancias',
        path: '/candidato/vacancias',
        icon: BriefcaseBusiness,
      },
      // {
      //   label: 'Configuración',
      //   path: '/candidato/config',
      //   icon: Settings,
      // }
      // Agregá más ítems específicos de candidatos si querés
    ];
  }
}

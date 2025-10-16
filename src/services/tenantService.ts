// src/services/tenantService.ts
import axios from 'axios';

const API_URL = 'http://localhost:4050'; // Ajustar si tenés .env

/**
 * Trae una lista de tenants paginada y filtrada.
 */
export async function fetchTenants({
    page = 1,
    limit = 10,
    name,
    slug,
    status,
}: {
    page?: number;
    limit?: number;
    name?: string;
    slug?: string;
    status?: string;
}) {
    try {
        const response = await axios.get(`${API_URL}/tenants`, {
            params: {
                page,
                limit,
                name,
                slug,
                status,
            },
            withCredentials: true, // 🔐 Enviar cookies httpOnly
        });

        return response.data; // { data, total, page, totalPages }
    } catch (error) {
        console.error('Error al traer tenants:', error);
        throw new Error('Error al obtener los tenants');
    }
}

export async function createTenant(data: {
    name: string;
    slug?: string;
    status?: 'activo' | 'suspendido' | 'archivado';
}) {
    try {
        const response = await axios.post(`${API_URL}/tenants`, data, {
            withCredentials: true, // 🔐 Importante para enviar token JWT en cookie
        });

        return response.data;
    } catch (error: any) {
        console.error('Error al crear tenant:', error);
        // Podés lanzar el mensaje del backend si existe
        throw new Error(
            error.response?.data?.message || 'Error al crear el tenant'
        );
    }
}

// 🔍 Obtener un tenant por ID
export async function fetchTenantById(id: string) {
    try {
        const response = await axios.get(`${API_URL}/tenants/${id}`, {
            withCredentials: true,
        });

        return response.data;
    } catch (error: any) {
        console.error('Error al obtener tenant:', error);
        throw new Error(
            error.response?.data?.message || 'Error al obtener el tenant'
        );
    }
}

export async function updateTenant(id: string, data: {
    name?: string;
    slug?: string;
    status?: 'activo' | 'suspendido' | 'archivado';
}) {
    try {
        const response = await axios.patch(`${API_URL}/tenants/${id}`, data, {
            withCredentials: true, // 🔐 para enviar cookies con JWT
        });

        return response.data;
    } catch (error: any) {
        console.error('Error al actualizar tenant:', error);
        throw new Error(
            error.response?.data?.message || 'Error al actualizar el tenant'
        );
    }
}
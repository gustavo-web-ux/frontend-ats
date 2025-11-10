// src/services/vacantesService.ts
import axios, { AxiosError } from 'axios';

const API_URL = 'http://localhost:4050'; // Podés cambiarlo a import.meta.env.VITE_API_URL

export interface Vacante {
    id: string;
    tenant: { name: string; slug: string };
    cargo: { nombre: string };
    ubicacion?: string;
    tipoContrato?: string;
    estado: 'abierta' | 'pausada' | 'cerrada';
    visibilidad: 'PUBLICA' | 'PRIVADA';
    resumen?: string;
    descripcion?: string;
    createdAt: string;
    // ...otros campos que necesites
}

/**
 * Obtiene todas las vacantes públicas (sin auth)
 */
export async function getVacantesPublicas() {
    const response = await axios.get(`${API_URL}/vacantes/publicasTodas`);
    return response.data;
}

export async function obtenerVacantePorId(id: string): Promise<Vacante> {
    try {
        const response = await axios.get<Vacante>(`${API_URL}/vacantes/${id}`, {
            withCredentials: true, // importante si usás cookies httpOnly para auth
        });
        return response.data;
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const msg = err.response?.data?.message || 'No se pudo obtener la vacante';
        throw new Error(msg);
    }
}

export async function obtenerResumenPostulaciones(vacanteId: string) {
    try {
        const response = await axios.get(`${API_URL}/vacantes/${vacanteId}/resumen`, {
            withCredentials: true,
        });
        return response.data; // contiene: [{ candidatoId, nombre, email, estado, score, detalle }]
    } catch (error: any) {
        console.error('Error al obtener resumen de postulaciones:', error);
        throw new Error(error.response?.data?.message || 'Error al obtener el resumen');
    }
}

export async function obtenerVacantesPorTenant() {
    const response = await axios.get(`${API_URL}/vacantes`, {
        params: { tenant: localStorage.getItem('tenant') || '' }, // o el slug actual del usuario
        withCredentials: true,
    });
    return response.data;
}

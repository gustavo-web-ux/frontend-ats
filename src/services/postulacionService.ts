// src/services/postulacionService.ts
import axios, { AxiosError } from 'axios';

const API_URL = 'http://localhost:4050'; // ajustá según .env

export interface CreatePostulacionDto {
    tenantSlug: string;
    vacanteId: string;
    fuente?: string;
    mensaje?: string;
    cvExtraUrl?: string;
}

export interface PostulacionFilterParams {
    tenant: string;
    vacanteId?: string;
    candidatoId?: string;
    estado?: 'postulado' | 'en_proceso' | 'descartado' | 'contratado';
}

export async function postularseAVacante(dto: CreatePostulacionDto) {
    try {
        const response = await axios.post(`${API_URL}/postulaciones`, dto, {
            withCredentials: true, // enviar cookies para auth
        });
        return response.data;
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const msg = err.response?.data?.message || 'No se pudo postular a la vacante';
        throw new Error(msg);
    }
}

export async function getPostulaciones(params: PostulacionFilterParams): Promise<any[]> {
    try {
        const response = await axios.get(`${API_URL}/postulaciones`, {
            params,
            withCredentials: true,
        });

        return response.data;
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const msg = err.response?.data?.message || 'Error al obtener postulaciones';
        throw new Error(msg);
    }
}
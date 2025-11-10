// src/services/respuestasPostulacionService.ts
import axios from 'axios';

const API_URL = 'http://localhost:4050';

export interface RespuestaPostulacion {
    postulacionId: string;
    preguntaId: string;
    respuestaTexto: string;
}

export async function enviarRespuesta(respuesta: RespuestaPostulacion) {
    try {
        const response = await axios.post(`${API_URL}/respuestas-postulacion`, respuesta, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        console.error('Error al enviar respuesta:', error);
        throw new Error(error.response?.data?.message || 'Error al enviar respuesta');
    }
}

export async function enviarRespuestasLote(respuestas: RespuestaPostulacion[]) {
    try {
        const response = await axios.post(`${API_URL}/respuestas-postulacion/bulk`, respuestas, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        console.error('Error al enviar respuestas en lote:', error);
        throw new Error(error.response?.data?.message || 'Error al enviar respuestas');
    }
}

export async function listarRespuestasPorPostulacion(postulacionId: string) {
    try {
        const response = await axios.get(`${API_URL}/respuestas-postulacion/by-postulacion/${postulacionId}`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        console.error('Error al obtener respuestas:', error);
        throw new Error(error.response?.data?.message || 'Error al obtener respuestas');
    }
}

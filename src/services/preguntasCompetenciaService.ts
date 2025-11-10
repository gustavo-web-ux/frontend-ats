// src/services/preguntasCompetenciaService.ts
import axios from 'axios';

const API_URL = 'http://localhost:4050'; // reemplazá si usás env

export interface PreguntaCompetencia {
    id: string;
    cargoId: string;
    texto: string;
    tipo: 'multiple_choice' | 'checkbox' | 'open_text';
    opciones?: string | null;
}

export async function crearPregunta(data: Omit<PreguntaCompetencia, 'id'>) {
    try {
        const response = await axios.post(`${API_URL}/preguntas-competencia`, data, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        console.error('Error al crear pregunta:', error);
        throw new Error(error.response?.data?.message || 'Error al crear pregunta');
    }
}

export async function listarPreguntasPorCargo(cargoId: string): Promise<PreguntaCompetencia[]> {
    try {
        const response = await axios.get(`${API_URL}/preguntas-competencia/by-cargo/${cargoId}`);
        return response.data;
    } catch (error: any) {
        console.error('Error al listar preguntas:', error);
        throw new Error(error.response?.data?.message || 'Error al obtener preguntas');
    }
}

// src/services/vacantesService.ts
import axios from 'axios';

const API_URL = 'http://localhost:4050'; // Podés cambiarlo a import.meta.env.VITE_API_URL

/**
 * Obtiene todas las vacantes públicas (sin auth)
 */
export async function getVacantesPublicas() {
    const response = await axios.get(`${API_URL}/vacantes/publicasTodas`);
    return response.data;
}

import axios from 'axios';

const API_URL = 'http://localhost:4050'; // ⚠️ o usá import.meta.env para .env.local

type CargoData = {
    nombre: string;
    descripcion?: string;
    competencias?: Record<string, any>;
};

// 🆕 Crear un nuevo cargo
export async function createCargo(data: CargoData) {
    try {
        const response = await axios.post(`${API_URL}/cargos`, data, {
            withCredentials: true, // 🔐 token por cookie httpOnly
        });

        return response.data;
    } catch (error: any) {
        console.error('Error al crear cargo:', error);
        throw new Error(error.response?.data?.message || 'Error al crear cargo');
    }
}

// 📥 Obtener lista de cargos paginados
export async function fetchCargos({
    tenant,
    page = 1,
    limit = 10
}: { tenant?: string; page?: number; limit?: number }) {
    try {
        const response = await axios.get(`${API_URL}/cargos`, {
            params: {
                ...(tenant ? { tenant } : {}),
                page,
                limit
            },
            withCredentials: true,
        });

        return response.data; // { data, total, page, totalPages }
    } catch (error: any) {
        console.error('Error al obtener cargos:', error);
        throw new Error(error.response?.data?.message || 'Error al obtener cargos');
    }
}

// 🔍 Obtener un cargo por ID
export async function fetchCargoById(id: string) {
    try {
        const response = await axios.get(`${API_URL}/cargos/${id}`, {
            withCredentials: true,
        });

        return response.data;
    } catch (error: any) {
        console.error('Error al obtener cargo:', error);
        throw new Error(error.response?.data?.message || 'Error al obtener el cargo');
    }
}

// ✏️ Actualizar un cargo por ID (parcial)
export async function updateCargo(id: string, data: CargoData) {
    try {
        const response = await axios.patch(`${API_URL}/cargos/${id}`, data, {
            withCredentials: true,
        });

        return response.data;
    } catch (error: any) {
        console.error('Error al actualizar cargo:', error);
        throw new Error(error.response?.data?.message || 'Error al actualizar el cargo');
    }
}

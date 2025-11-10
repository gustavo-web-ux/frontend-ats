// src/services/userService.ts
import axios, { AxiosError } from 'axios';

const API_URL = 'http://localhost:4050'; // ajustá según tu .env

export async function getUsers(page = 1, limit = 10) {
    try {
        const response = await axios.get(`${API_URL}/auth/users`, {
            params: { page, limit },
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        if (error.response?.status === 403) throw new Error('Acceso denegado');
        throw new Error('Error al obtener usuarios');
    }
}

export async function getUserById(id: string) {
    try {
        const response = await axios.get(`${API_URL}/auth/users/${id}`, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        if (error.response?.status === 404) throw new Error('Usuario no encontrado');
        throw new Error('Error al obtener el usuario');
    }
}

export async function createUserInTenant(data: {
    name: string;
    email: string;
    password: string;
    roleId?: string;
    roleName?: string;
}) {
    try {
        const response = await axios.post(`${API_URL}/auth/tenant/users`, data, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        const message = error.response?.data?.message || 'Error al crear usuario';
        throw new Error(message);
    }
}

export async function updateUser(
    id: string,
    data: {
        name?: string;
        email?: string;
        password?: string;
        roleId?: string;
        roleName?: string;
    }
) {
    try {
        const response = await axios.patch(`${API_URL}/auth/users/${id}`, data, {
            withCredentials: true,
        });
        return response.data;
    } catch (error: any) {
        const message = error.response?.data?.message || 'Error al actualizar usuario';
        throw new Error(message);
    }
}

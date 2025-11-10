import axios, { AxiosError } from 'axios';

const API_URL = 'http://localhost:4050'; // o tu variable de entorno

export interface RegisterCandidatoDto {
    name: string;
    email: string;
    password: string;
    telefono?: string;
    cvUrl?: string;
}

export async function loginCandidato(email: string, password: string) {
    try {
        const res = await axios.post(`${API_URL}/auth/candidatos/login`, {
            email,
            password
        }, {
            withCredentials: true
        });

        return res.data; // 👈 devolvés lo que venga del backend
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al iniciar sesión';
        throw new Error(message);
    }
}

export async function getMisPostulaciones() {
    try {
        const res = await axios.get(`${API_URL}/auth/candidatos/mis-postulaciones`, {
            withCredentials: true,
        });

        return res.data;
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al obtener postulaciones';
        throw new Error(message);
    }
}

export async function getCurrentCandidato() {
    const res = await axios.get(`${API_URL}/auth/candidatos/me`, { withCredentials: true });

    //console.log(res.data);

    return res.data;
}

export async function logoutCandidato() {
    try {
        const res = await axios.post(
            `${API_URL}/auth/candidatos/logout`,
            {},
            {
                withCredentials: true, // 👈 necesario para que se mande la cookie
            }
        );

        return res.data;
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al cerrar sesión';
        throw new Error(message);
    } finally {
        // localStorage.removeItem('tipoUsuario');
        // localStorage.removeItem('usuario');
        window.location.href = '/login';
    }
}

export async function registerCandidato(data: RegisterCandidatoDto) {
    try {
        const res = await axios.post(`${API_URL}/auth/candidatos/register`, data, {
            withCredentials: true,
        });

        return res.data; // puede ser el candidato, token, o un mensaje
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al registrar candidato';
        throw new Error(message);
    }
}

export async function uploadAvatar(avatarFile: File): Promise<{ message: string, filename: string, url: string }> {
    const formData = new FormData();
    formData.append('avatar', avatarFile);

    try {
        const res = await axios.post(`${API_URL}/auth/candidatos/avatar`, formData, {
            withCredentials: true,
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        return res.data; // { message, filename, url }
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al subir avatar';
        throw new Error(message);
    }
}

export async function uploadCV(cvFile: File): Promise<{ message: string, filename: string, url: string }> {
    const formData = new FormData();
    formData.append('cv', cvFile);

    try {
        const res = await axios.post(`${API_URL}/auth/candidatos/cv`, formData, {
            withCredentials: true,
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        return res.data; // { message, filename, url }
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al subir el CV';
        throw new Error(message);
    }
}

export async function uploadTempCV(cvFile: File): Promise<{ message: string, filename: string, url: string }> {
    const formData = new FormData();
    formData.append('cv', cvFile);

    try {
        const res = await axios.post(`${API_URL}/auth/candidatos/cv-temp`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        return res.data; // { message, filename, url }
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al subir el CV';
        throw new Error(message);
    }
}

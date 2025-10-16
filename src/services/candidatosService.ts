import axios, { AxiosError } from 'axios';

const API_URL = 'http://localhost:4050'; // o tu variable de entorno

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

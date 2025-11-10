// src/services/authService.ts
import axios, { AxiosError } from 'axios';

const API_URL = 'http://localhost:4050'; // ajustá según .env

/**
 * Intenta iniciar sesión con las credenciales proporcionadas.
 * @param email - Correo electrónico del usuario
 * @param password - Contraseña del usuario
 * @param tenantSlug - Slug del tenant (opcional)
 */

export async function loginUser(
    email: string,
    password: string,
    //tenantSlug: string = ''
): Promise<void> {
    try {
        await axios.post(
            `${API_URL}/auth/login`,
            { email, password },
            { withCredentials: true } // 🔐 envía/recibe cookie
        );
        // No guardamos el token: ya está en cookie httpOnly
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al iniciar sesión';
        throw new Error(message);
    }
}

export async function getUsersByRole(page = 1, limit = 10) {
    try {
        const response = await axios.get(`${API_URL}/auth/users`, {
            params: { page, limit },
            withCredentials: true, // 🔐 envía cookie access_token
        });

        return response.data;

    } catch (error: any) {
        if (error.response?.status === 403) {
            throw new Error('No tienes permisos para ver esta información');
        }
        throw new Error('Error al obtener los usuarios');
    }
}

export async function validateSession() {
    try {
        const response = await axios.get(`${API_URL}/auth/validate`, {
            withCredentials: true,
        });

        const user = response.data.user;
        //console.log('Usuario obtenido en validateSession:', user);

        return user;
    } catch (error: any) {
        if (error.response?.status === 401) {
            console.warn('Token inválido o expirado');
            return null;
        }
        throw new Error('Error al validar la sesión');
    }
}

/**
 * Verifica si la sesión está activa mediante /auth/me
 */
export async function getCurrentUser() {
    try {
        const response = await axios.get(`${API_URL}/auth/me`, {
            withCredentials: true // 🔐 envía cookie
        });
        //console.log(response.data);
        return response.data;

    } catch (error) {
        throw new Error('Sesión no válida');
    }
}

export async function createTenantUser(
    name: string,
    email: string,
    password: string,
    tenantSlug: string,
    roleId?: string,
    roleName?: string
): Promise<any> {
    try {
        const response = await axios.post(
            `${API_URL}/auth/users`,
            { name, email, password, tenantSlug, roleId, roleName },
            { withCredentials: true } // Envía cookies para la autenticación
        );
        return response.data; // Devuelve el usuario creado
    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al crear el usuario';
        throw new Error(message);
    }
}

/**
 * Obtiene un usuario por su ID.
 * Requiere sesión activa (token en cookie httpOnly).
 */
export async function getUserById(id: string) {
    try {
        const response = await axios.get(`${API_URL}/auth/users/${id}`, {
            withCredentials: true,
        });

        return response.data;

    } catch (error: any) {
        if (error.response?.status === 404) {
            throw new Error('Usuario no encontrado o sin permisos');
        }
        if (error.response?.status === 403) {
            throw new Error('Acceso denegado');
        }

        throw new Error('Error al obtener el usuario');
    }
}

export async function updateTenantUser(
    id: string,
    data: {
        name?: string;
        email?: string;
        password?: string;
        tenantSlug?: string;
        roleId?: string;
        roleName?: string;
    }
): Promise<any> {
    try {
        const response = await axios.patch(
            `${API_URL}/auth/users/${id}`,
            data,
            {
                withCredentials: true, // Envía cookies con token de sesión
            }
        );

        return response.data;

    } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        const message = err.response?.data?.message || 'Error al actualizar el usuario';
        throw new Error(message);
    }
}

/**
 * Cierra sesión limpiando la cookie en el backend
 */
export async function logoutUser() {
    try {
        await axios.post(
            `${API_URL}/auth/logout`,
            {},
            { withCredentials: true } // 🔐 envía cookie para borrarla
        );
    } catch (error) {
        console.warn('Error cerrando sesión:', error);
    } finally {
        // Redirigir al login sin limpiar nada local
        // localStorage.removeItem('tipoUsuario');
        // localStorage.removeItem('usuario');
        window.location.href = '/login/corp';
    }
}

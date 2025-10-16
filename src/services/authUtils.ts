// src/services/authUtils.ts
import { getCurrentUser } from './authService';

/**
 * Verifica si el usuario tiene una sesión activa.
 * Devuelve true o false según el resultado del backend.
 */
export async function isAuthenticated(): Promise<boolean> {
    try {
        await getCurrentUser();
        return true;
    } catch {
        return false;
    }
}

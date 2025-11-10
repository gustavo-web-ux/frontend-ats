import { getCurrentUser } from './authService';
import { getCurrentCandidato } from './candidatosService';

export async function isAuthenticated(): Promise<boolean> {
    try {
        // Primero intento usuario corporativo
        await getCurrentUser();
        return true;
    } catch {
        try {
            // Si falla, intento candidato
            const candidato = await getCurrentCandidato();
            return !!candidato;
        } catch {
            return false;
        }
    }
}

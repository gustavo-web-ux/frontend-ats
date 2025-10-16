// src/components/CrearTenantForm.tsx
import { useState, useEffect } from 'react';
import { createTenant, updateTenant } from '../../../services/tenantService';
import { toast } from 'react-toastify';
import '../../styles/CrearTenantForm.css';

export default function CrearTenantForm({ onSuccess, initialData = null }) {

    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [status, setStatus] = useState('activo');
    const [loading, setLoading] = useState(false);

    // ✅ Cargar datos cuando initialData cambia
    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setSlug(initialData.slug || '');
            setStatus(initialData.status || 'activo');
        } else {
            setName('');
            setSlug('');
            setStatus('activo');
        }
    }, [initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (initialData?.id) {
                // Modo edición
                await updateTenant(initialData.id, { name, slug, status });
                toast.success('Tenant actualizado exitosamente');
            } else {
                // Modo creación
                await createTenant({ name, slug, status });
                toast.success('Tenant creado exitosamente');
            }

            onSuccess?.(); // Refrescar tabla y cerrar modal
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="crear-tenant-form">
            <h3>{initialData?.id ? 'Editar Tenant' : 'Crear nuevo Tenant'}</h3>

            <div>
                <label>Nombre:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Slug:</label>
                <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="ej: mi-empresa"
                    required // ✅ ← esta línea es clave
                />
            </div>

            <div>
                <label>Estado:</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="activo">Activo</option>
                    <option value="suspendido">Suspendido</option>
                    <option value="archivado">Archivado</option>
                </select>
            </div>

            <button type="submit" disabled={loading}>
                {loading
                    ? initialData?.id ? 'Actualizando...' : 'Creando...'
                    : initialData?.id ? 'Actualizar Tenant' : 'Crear Tenant'}
            </button>
        </form>
    );
}


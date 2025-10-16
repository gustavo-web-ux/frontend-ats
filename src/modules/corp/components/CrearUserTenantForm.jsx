// src/components/CrearUserTenantForm.tsx
import { useState, useEffect } from 'react';
import { createTenantUser, updateTenantUser } from '../../../services/authService';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import '../../styles/CrearTenantForm.css';

export default function CrearUserTenantForm({ onSuccess, initialData = null }) {
    const [name, setName] = useState(initialData?.name_usuario || '');
    const [email, setEmail] = useState(initialData?.email || '');
    const [tenantSlug, setTenantSlug] = useState(initialData?.slug_empresa || '');
    const [roleName, setRoleName] = useState(initialData?.name_rol || '');
    const [password, setPassword] = useState(''); // vacía por defecto
    const [loading, setLoading] = useState(false);
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const esEdicion = !!initialData;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!tenantSlug.trim()) {
            toast.error('Debes ingresar el tenantSlug');
            setLoading(false);
            return;
        }

        if (!roleName.trim()) {
            toast.error('Debes ingresar el rol');
            setLoading(false);
            return;
        }

        try {
            if (esEdicion) {
                await updateTenantUser(initialData.id, {
                    name,
                    email,
                    password: password || undefined, // Solo enviar si se llenó
                    tenantSlug,
                    roleName,
                });
                toast.success('Usuario actualizado exitosamente');
            } else {
                await createTenantUser(name, email, password, tenantSlug, undefined, roleName);
                toast.success('Usuario creado exitosamente');
            }

            onSuccess?.();
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="crear-tenant-form">
            <h3>{esEdicion ? 'Editar usuario del Tenant' : 'Crear nuevo usuario para un Tenant'}</h3>

            <div>
                <label>Tenant Slug:</label>
                <input
                    type="text"
                    value={tenantSlug}
                    onChange={(e) => setTenantSlug(e.target.value)}
                    placeholder="ej: mi-empresa"
                    required
                    disabled={esEdicion} // 👈 No editable en edición
                    style={esEdicion ? { backgroundColor: '#f0f0f0' } : {}}
                />
            </div>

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
                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Contraseña:</label>
                <div style={{ position: 'relative' }}>
                    <input
                        type={mostrarPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        placeholder={esEdicion ? 'Dejar en blanco para no cambiar' : ''}
                        style={{ paddingRight: '35px' }}
                        required={!esEdicion} // 👈 Requerida solo en creación
                    />
                    <span
                        onClick={() => setMostrarPassword(!mostrarPassword)}
                        style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            cursor: 'pointer',
                            fontSize: '18px',
                            color: '#555',
                        }}
                        title={mostrarPassword ? 'Ocultar' : 'Mostrar'}
                    >
                        {mostrarPassword ? '🙈' : '👁️'}
                    </span>
                </div>
            </div>

            <div>
                <label>Rol:</label>
                <input
                    type="text"
                    value={roleName}
                    onChange={(e) => setRoleName(e.target.value)}
                    placeholder="Ej: RECLUTADOR"
                    required
                />
            </div>

            <button type="submit" disabled={loading}>
                {loading
                    ? esEdicion ? 'Actualizando...' : 'Creando...'
                    : esEdicion ? 'Actualizar Usuario' : 'Crear Usuario'}
            </button>
        </form>

    );
}
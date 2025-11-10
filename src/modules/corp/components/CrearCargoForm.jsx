import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { createCargo, updateCargo } from '../../../services/cargoService';

export default function CrearCargoForm({ initialData, onSuccess }) {
    const { register, handleSubmit, reset } = useForm();
    const [competencias, setCompetencias] = useState([]);
    const [nuevaClave, setNuevaClave] = useState('');
    const [nuevoValor, setNuevoValor] = useState('');

    useEffect(() => {
        if (initialData) {
            reset({ nombre: initialData.nombre });
            setCompetencias(
                initialData.competencias
                    ? Object.entries(initialData.competencias).map(([k, v]) => ({ key: k, value: v }))
                    : []
            );
        } else {
            reset({ nombre: '' });
            setCompetencias([]);
        }
    }, [initialData, reset]);

    const agregarCompetencia = () => {
        if (!nuevaClave) {
            toast.warning('La competencia debe tener un nombre');
            return;
        }

        setCompetencias(prev => [...prev, { key: nuevaClave, value: nuevoValor }]);
        setNuevaClave('');
        setNuevoValor('');
    };

    const eliminarCompetencia = (keyToDelete) => {
        setCompetencias(prev => prev.filter(comp => comp.key !== keyToDelete));
    };

    const onSubmit = async (formData) => {
        try {
            // Convertir competencias a objeto JSON
            const competenciasObj = competencias.reduce((acc, item) => {
                acc[item.key] = item.value;
                return acc;
            }, {});

            const data = {
                nombre: formData.nombre,
                ...(Object.keys(competenciasObj).length > 0 && { competencias: competenciasObj }),
            };

            // 👇 Agregá este log aquí:
            console.log('Payload que se envía a createCargo:', data);

            if (initialData?.id) {
                await updateCargo(initialData.id, data);
                toast.success('Cargo actualizado');
            } else {
                await createCargo(data);
                toast.success('Cargo creado');
            }

            onSuccess();
        } catch (error) {
            toast.error(error.message || 'Error al guardar cargo');
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h3>{initialData ? 'Editar Cargo' : 'Crear Cargo'}</h3>

            <div>
                <label>Nombre del Cargo:</label>
                <input type="text" {...register('nombre', { required: true })} />
            </div>

            <div style={{ marginTop: '1rem' }}>
                <label>Agregar competencia:</label>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                    <input
                        type="text"
                        placeholder="Nombre (clave)"
                        value={nuevaClave}
                        onChange={(e) => setNuevaClave(e.target.value)}
                    />
                    <select value={nuevoValor} onChange={(e) => setNuevoValor(e.target.value)}>
                        <option value="">Seleccionar nivel</option>
                        <option value="Básico">Básico</option>
                        <option value="Intermedio">Intermedio</option>
                        <option value="Avanzado">Avanzado</option>
                    </select>

                    <button type="button" onClick={agregarCompetencia}>➕</button>
                </div>

                <ul>
                    {competencias.map((comp) => (
                        <li key={comp.key} style={{ marginBottom: '4px' }}>
                            <strong>{comp.key}</strong>: {comp.value}{' '}
                            <button type="button" onClick={() => eliminarCompetencia(comp.key)}>❌</button>
                        </li>
                    ))}
                </ul>
            </div>

            <button type="submit" style={{ marginTop: '1rem' }}>
                {initialData ? 'Actualizar' : 'Crear'}
            </button>
        </form>
    );
}

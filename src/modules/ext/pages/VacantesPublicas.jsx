// src/pages/VacantesPublicas.jsx
import { useEffect, useState } from 'react';
import { getVacantesPublicas } from '../../../services/vacantesService';
import { Link } from 'react-router-dom';
import '../../styles/VacantesPublicas.css'; // Si querés separar el estilo

function VacantesPublicas() {
    const [vacantes, setVacantes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getVacantesPublicas()
            .then(setVacantes)
            .catch(err => console.error('Error al cargar vacantes:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p className="loading">Cargando...</p>;

    return (
        <div className="vacantes-container">
            <h2>Vacantes Activas</h2>
            {vacantes.length === 0 ? (
                <p>No hay vacantes disponibles.</p>
            ) : (
                <div className="cards-grid">
                    {vacantes.map((vac) => (
                        <div className="card" key={vac.id}>
                            <h3>{vac.titulo}</h3>
                            <p className="empresa-nombre"><strong>Empresa: {vac.tenant?.name}</strong></p>
                            <p><strong>Cargo:</strong> {vac.cargo?.nombre}</p>
                            <p><strong>Ubicación:</strong> {vac.ubicacion || 'Remoto / No especificada'}</p>
                            <p><strong>Publicado:</strong> {new Date(vac.createdAt).toLocaleDateString()}</p>
                            <div className="btn-group">
                                <button className="postularme-btn">Ver detalles</button>
                                <Link to="/login-can" className="postularme-btn">
                                    Postularme
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default VacantesPublicas;

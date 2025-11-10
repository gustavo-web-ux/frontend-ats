// src/pages/VacantesCandidatos.jsx
import { useEffect, useState } from 'react';
import { getVacantesPublicas } from '../../../services/vacantesService';
import { getMisPostulaciones } from '../../../services/candidatosService';
import { Link } from 'react-router-dom';
import '../../styles/VacantesPublicas.css'; // Si querés separar el estilo

function VacantesCandidatos() {
    const [vacantes, setVacantes] = useState([]);
    const [postulaciones, setPostulaciones] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            getVacantesPublicas(),
            getMisPostulaciones()
        ])
            .then(([vacantesData, postulacionesData]) => {
                setVacantes(vacantesData);
                setPostulaciones(postulacionesData);
            })
            .catch(err => console.error('Error al cargar vacantes o postulaciones:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p className="loading">Cargando...</p>;

    // Extraer solo los IDs de vacantes a las que ya se postuló
    const vacantesPostuladas = postulaciones.map(p => p.vacanteId);

    return (
        <div className="vacantes-container">
            <h2>Vacantes Activas</h2>
            {vacantes.length === 0 ? (
                <p>No hay vacantes disponibles.</p>
            ) : (
                <div className="cards-grid">
                    {vacantes.map((vac) => {
                        const yaPostulado = vacantesPostuladas.includes(vac.id);

                        return (
                            <div className="card" key={vac.id}>
                                <h3>{vac.titulo}</h3>
                                <p className="empresa-nombre"><strong>Empresa: {vac.tenant?.name}</strong></p>
                                <p><strong>Cargo:</strong> {vac.cargo?.nombre}</p>
                                <p><strong>Ubicación:</strong> {vac.ubicacion || 'Remoto / No especificada'}</p>
                                <p><strong>Publicado:</strong> {new Date(vac.createdAt).toLocaleDateString()}</p>

                                <div className="btn-group">
                                    {yaPostulado ? (
                                        <div className="ya-postulado-msg">✅ Ya te postulaste</div>
                                    ) : (
                                        <Link to={`/candidato/postular/${vac.id}`} className="postularme-btn">
                                            Postularme
                                        </Link>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default VacantesCandidatos;

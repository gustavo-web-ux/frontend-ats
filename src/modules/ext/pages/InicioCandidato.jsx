import { useEffect, useState } from 'react';
import { getCurrentCandidato, getMisPostulaciones } from '../../../services/candidatosService';
import './InicioCandidato.css'

export default function InicioCandidato() {
    const [candidato, setCandidato] = useState(null);
    const [postulaciones, setPostulaciones] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const c = await getCurrentCandidato();
                const p = await getMisPostulaciones();

                //console.log("ESTE ES c: ", c);
                //console.log("ESTE ES p: ", p);

                setCandidato(c);
                setPostulaciones(p.postulaciones || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (loading) return <p>Cargando...</p>;

    return (
        <div className="candidato-container">
            {/* Card del perfil */}
            <div className="perfil-card">
                <h2>👤 Perfil del Candidato</h2>
                <p><strong>Nombre:</strong> {candidato.nombre}</p>
                <p><strong>Email:</strong> {candidato.email}</p>
                <p><strong>Teléfono:</strong> {candidato.telefono}</p>
                {candidato.cvUrl && (
                    <p>
                        <strong>CV:</strong>{' '}
                        <a href={candidato.cvUrl} target="_blank" rel="noopener noreferrer">
                            Ver CV
                        </a>
                    </p>
                )}
                {candidato.perfil && (
                    <div className="perfil-detalle">
                        <p><strong>Sobre mí:</strong> {candidato.perfil.sobreMi}</p>
                        <p><strong>Habilidades:</strong> {candidato.perfil.habilidades?.join(', ')}</p>
                        <p><strong>Experiencia:</strong> {candidato.perfil.experiencia}</p>
                    </div>
                )}
            </div>

            {/* Postulaciones */}
            <div className="postulaciones-section">
                <h3>📄 Mis Postulaciones</h3>
                {postulaciones.length === 0 ? (
                    <p>No tenés postulaciones aún.</p>
                ) : (
                    <ul className="postulaciones-list">
                        {postulaciones.map((p, i) => (
                            <li key={i} className="postulacion-card">
                                <p><strong>Vacante:</strong> {p.vacante?.title}</p>
                                <p><strong>Empresa:</strong> {p.vacante?.tenant?.name}</p>
                                <p><strong>Cargo:</strong> {p.vacante?.cargo?.name}</p>
                                <p><strong>Estado:</strong> {p.estado}</p>
                                <p><strong>Fecha:</strong> {new Date(p.createdAt).toLocaleDateString()}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Box,
    Button,
    Typography,
    Paper,
    RadioGroup,
    FormControlLabel,
    Radio,
    Checkbox,
    TextField,
    List,
    ListItem,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { toast } from 'react-toastify';

import { listarPreguntasPorCargo } from '../../../services/preguntasCompetenciaService';
import { enviarRespuestasLote } from '../../../services/respuestasPostulacionService';

export default function RespondePreguntas() {
    const { vacanteId } = useParams(); // ID de la vacante
    const navigate = useNavigate();

    const [preguntas, setPreguntas] = useState([]);
    const [respuestas, setRespuestas] = useState({});
    const [cargo, setCargo] = useState(null);
    const [loading, setLoading] = useState(false);

    // 📌 Cargar preguntas del cargo asociado a la vacante
    useEffect(() => {
        const cargar = async () => {
            try {
                // Podés tener un servicio que obtenga la vacante y su cargo asociado
                const vacanteRes = await fetch(`http://localhost:4050/vacantes/${vacanteId}`);
                const vacante = await vacanteRes.json();
                setCargo(vacante.cargo);

                const preguntasRes = await listarPreguntasPorCargo(vacante.cargo.id);
                setPreguntas(preguntasRes);
            } catch (err) {
                toast.error('Error al cargar preguntas');
            }
        };
        cargar();
    }, [vacanteId]);

    // 📋 Manejar cambios en las respuestas
    const handleChange = (preguntaId, value, tipo) => {
        setRespuestas((prev) => {
            if (tipo === 'checkbox') {
                // si es múltiple, agregar o quitar valor
                const current = prev[preguntaId] || [];
                const newValues = current.includes(value)
                    ? current.filter((v) => v !== value)
                    : [...current, value];
                return { ...prev, [preguntaId]: newValues };
            }
            return { ...prev, [preguntaId]: value };
        });
    };

    // 📤 Enviar todas las respuestas
    const handleSubmit = async () => {
        try {
            setLoading(true);
            const respuestasLote = Object.entries(respuestas).map(([preguntaId, respuesta]) => ({
                postulacionId: vacanteId, // o el ID real de la postulación
                preguntaId,
                respuestaTexto: Array.isArray(respuesta)
                    ? JSON.stringify(respuesta)
                    : respuesta,
            }));

            await enviarRespuestasLote(respuestasLote);
            toast.success('Respuestas enviadas correctamente');
            navigate('/candidato/vacancias');
        } catch (err) {
            toast.error('Error al enviar respuestas');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ maxWidth: 800, margin: '0 auto', mt: 4 }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/candidato/vacancias')}
                sx={{ mb: 2 }}
            >
                Volver
            </Button>

            <Typography variant="h5" gutterBottom>
                Responder preguntas para el cargo: {cargo?.nombre || '...'}
            </Typography>

            {preguntas.map((p) => (
                <Paper key={p.id} sx={{ p: 2, mb: 2 }}>
                    <Typography variant="subtitle1">{p.texto}</Typography>

                    {p.tipo === 'multiple_choice' && (
                        <RadioGroup
                            value={respuestas[p.id] || ''}
                            onChange={(e) => handleChange(p.id, e.target.value, p.tipo)}
                        >
                            {JSON.parse(p.opciones || '[]').map((opt, idx) => (
                                <FormControlLabel
                                    key={idx}
                                    value={opt}
                                    control={<Radio />}
                                    label={opt}
                                />
                            ))}
                        </RadioGroup>
                    )}

                    {p.tipo === 'checkbox' && (
                        <List>
                            {JSON.parse(p.opciones || '[]').map((opt, idx) => (
                                <ListItem key={idx}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={(respuestas[p.id] || []).includes(opt)}
                                                onChange={() => handleChange(p.id, opt, p.tipo)}
                                            />
                                        }
                                        label={opt}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    )}

                    {p.tipo === 'open_text' && (
                        <TextField
                            fullWidth
                            multiline
                            minRows={2}
                            value={respuestas[p.id] || ''}
                            onChange={(e) => handleChange(p.id, e.target.value, p.tipo)}
                            sx={{ mt: 1 }}
                        />
                    )}
                </Paper>
            ))}

            {preguntas.length > 0 && (
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    Enviar respuestas
                </Button>
            )}
        </Box>
    );
}

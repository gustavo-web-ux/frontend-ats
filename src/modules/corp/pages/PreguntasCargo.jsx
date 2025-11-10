import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { fetchCargoById } from '../../../services/cargoService';
import {
    listarPreguntasPorCargo,
    crearPregunta
} from '../../../services/preguntasCompetenciaService';

import {
    TextField,
    Button,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    Typography,
    Box,
    Paper,
    List,
    ListItem,
    ListItemText
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function PreguntasCargo() {
    const { cargoId } = useParams();
    const [cargo, setCargo] = useState(null);
    const [preguntas, setPreguntas] = useState([]);       // Preguntas que ya existen (desde backend)
    const [nuevasPreguntas, setNuevasPreguntas] = useState([]); // 🔹 buffer local de nuevas
    const [texto, setTexto] = useState('');
    const [tipo, setTipo] = useState('multiple_choice');
    const [opciones, setOpciones] = useState('');
    const [opcionesArray, setOpcionesArray] = useState([]);
    const [nuevaOpcion, setNuevaOpcion] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const cargarPreguntas = async () => {
        try {
            const res = await listarPreguntasPorCargo(cargoId);
            setPreguntas(res);
        } catch (err) {
            toast.error('Error al cargar preguntas');
        }
    };

    const cargarCargo = async () => {
        try {
            const res = await fetchCargoById(cargoId);
            setCargo(res);
        } catch (err) {
            toast.error('Error al obtener datos del cargo');
        }
    };

    useEffect(() => {
        if (cargoId) {
            cargarCargo();
            cargarPreguntas();
        }
    }, [cargoId]);

    const agregarPreguntaLocal = () => {
        if (!texto.trim()) return toast.warning('Texto obligatorio');

        const nueva = {
            texto,
            tipo,
            opciones:
                opcionesArray.length > 0 ? JSON.stringify(opcionesArray) : undefined,
        };

        setNuevasPreguntas((prev) => [...prev, nueva]);
        setTexto('');
        setOpciones('');
        setOpcionesArray([]);
        setNuevaOpcion('');
        toast.info('Pregunta agregada localmente');
    };

    const eliminarPreguntaLocal = (index) => {
        setNuevasPreguntas((prev) => prev.filter((_, i) => i !== index));
    };

    const guardarPreguntas = async () => {
        if (nuevasPreguntas.length === 0) return toast.warning('No hay preguntas para guardar');
        setLoading(true);
        try {
            for (const p of nuevasPreguntas) {
                await crearPregunta({ cargoId, ...p });
            }
            toast.success('Preguntas guardadas correctamente');
            setNuevasPreguntas([]);
            await cargarPreguntas();
        } catch (err) {
            toast.error('Error al guardar preguntas');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ maxWidth: 700, margin: '0 auto', mt: 4 }}>
            <Button
                onClick={() => navigate('/cargos')}
                startIcon={<ArrowBackIcon />}
                variant="outlined"
                sx={{ mb: 2 }}
            >
                Volver a Cargos
            </Button>
            <Typography variant="h5" gutterBottom>
                Preguntas para el cargo: {cargo?.nombre}
            </Typography>

            {/* 🔹 Formulario para agregar localmente */}
            <Paper sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6">Agregar Pregunta</Typography>

                <TextField
                    fullWidth
                    label="Texto de la pregunta"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    sx={{ mt: 2 }}
                />

                <FormControl fullWidth sx={{ mt: 2 }}>
                    <InputLabel id="tipo-label">Tipo</InputLabel>
                    <Select
                        labelId="tipo-label"
                        value={tipo}
                        label="Tipo de pregunta"
                        onChange={(e) => setTipo(e.target.value)}
                    >
                        <MenuItem value="multiple_choice">Opción única</MenuItem>
                        <MenuItem value="checkbox">Opción múltiple</MenuItem>
                        <MenuItem value="open_text">Texto libre</MenuItem>
                    </Select>
                </FormControl>

                {(tipo === 'multiple_choice' || tipo === 'checkbox') && (
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle1">Opciones</Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                            <TextField
                                label="Nueva opción"
                                size="small"
                                value={nuevaOpcion}
                                onChange={(e) => setNuevaOpcion(e.target.value)}
                                sx={{ flexGrow: 1 }}
                            />
                            <Button
                                variant="outlined"
                                onClick={() => {
                                    if (!nuevaOpcion.trim()) return toast.warning('Ingresá una opción');
                                    setOpcionesArray((prev) => [...prev, nuevaOpcion.trim()]);
                                    setNuevaOpcion('');
                                }}
                            >
                                ➕
                            </Button>
                        </Box>

                        {opcionesArray.length > 0 && (
                            <List dense sx={{ mt: 1 }}>
                                {opcionesArray.map((opt, idx) => (
                                    <ListItem
                                        key={idx}
                                        secondaryAction={
                                            <Button
                                                color="error"
                                                size="small"
                                                onClick={() =>
                                                    setOpcionesArray((prev) => prev.filter((_, i) => i !== idx))
                                                }
                                            >
                                                ❌
                                            </Button>
                                        }
                                    >
                                        <ListItemText primary={opt} />
                                    </ListItem>
                                ))}
                            </List>
                        )}
                    </Box>
                )}

                <Button
                    variant="outlined"
                    onClick={agregarPreguntaLocal}
                    sx={{ mt: 2 }}
                >
                    ➕ Agregar a lista
                </Button>

                {nuevasPreguntas.length > 0 && (
                    <>
                        <Typography variant="subtitle1" sx={{ mt: 3 }}>
                            Preguntas nuevas sin guardar:
                        </Typography>
                        <List>
                            {nuevasPreguntas.map((p, i) => (
                                <ListItem key={i} divider>
                                    <ListItemText
                                        primary={p.texto}
                                        secondary={`Tipo: ${p.tipo} | Opciones: ${p.opciones || '-'}`}
                                    />
                                    <Button color="error" onClick={() => eliminarPreguntaLocal(i)}>
                                        Eliminar
                                    </Button>
                                </ListItem>
                            ))}
                        </List>

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={guardarPreguntas}
                            disabled={loading}
                        >
                            💾 Guardar todas
                        </Button>
                    </>
                )}
            </Paper>

            {/* 🔹 Listado de preguntas existentes (desde backend) */}
            <Typography variant="h6">Preguntas ya guardadas</Typography>
            <List>
                {preguntas.map((p) => (
                    <ListItem key={p.id} divider>
                        <ListItemText
                            primary={p.texto}
                            secondary={`Tipo: ${p.tipo} | Opciones: ${p.opciones || '-'}`}
                        />
                    </ListItem>
                ))}
            </List>
        </Box>
    );
}


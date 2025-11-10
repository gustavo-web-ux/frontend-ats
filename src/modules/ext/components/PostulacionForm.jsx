// src/modules/ext/pages/PostulacionVacante.jsx
import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  List,
  ListItem
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { obtenerVacantePorId } from '../../../services/vacantesService';
import { postularseAVacante } from '../../../services/postulacionService';
import { listarPreguntasPorCargo } from '../../../services/preguntasCompetenciaService';
import { enviarRespuestasLote } from '../../../services/respuestasPostulacionService';

export default function PostulacionForm() {
  const { vacanteId } = useParams();
  const navigate = useNavigate();

  const [vacante, setVacante] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [cvExtraUrl, setCvExtraUrl] = useState('');
  const [fuente, setFuente] = useState('web');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 👉 preguntas y respuestas
  const [preguntas, setPreguntas] = useState([]);
  const [respuestas, setRespuestas] = useState({});

  // 🔹 cargar vacante y preguntas del cargo
  useEffect(() => {
    if (!vacanteId) return;
    const cargar = async () => {
      try {
        const vacanteData = await obtenerVacantePorId(vacanteId);
        setVacante(vacanteData);
        if (vacanteData?.cargo?.id) {
          const preg = await listarPreguntasPorCargo(vacanteData.cargo.id);
          setPreguntas(preg);
        }
      } catch (err) {
        console.error(err);
        setError('Error al cargar la vacante o preguntas');
      }
    };
    cargar();
  }, [vacanteId]);

  // Manejar cambio de respuesta
  const handleChangeRespuesta = (preguntaId, value, tipo) => {
    setRespuestas(prev => {
      if (tipo === 'checkbox') {
        const current = prev[preguntaId] || [];
        const newValues = current.includes(value)
          ? current.filter(v => v !== value)
          : [...current, value];
        return { ...prev, [preguntaId]: newValues };
      }
      return { ...prev, [preguntaId]: value };
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1️⃣ Crear la postulación normal
      const postulacion = await postularseAVacante({
        vacanteId,
        tenantSlug: vacante.tenant.slug,
        mensaje: mensaje.trim() || undefined,
        cvExtraUrl: cvExtraUrl.trim() || undefined,
        fuente
      });

      // 2️⃣ Enviar las respuestas si hay preguntas
      if (preguntas.length > 0) {
        const respuestasLote = Object.entries(respuestas).map(([preguntaId, respuesta]) => ({
          postulacionId: postulacion.id, // usa el id devuelto por el backend
          preguntaId,
          respuestaTexto: Array.isArray(respuesta) ? JSON.stringify(respuesta) : respuesta
        }));

        if (respuestasLote.length > 0) {
          await enviarRespuestasLote(respuestasLote);
        }
      }

      toast.success('✅ Postulación y respuestas enviadas con éxito');
      navigate('/candidato/vacancias');
    } catch (err) {
      console.error(err);
      const msg = err?.message || 'Ocurrió un error al postularse';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (error && !vacante) {
    return (
      <Box mt={4}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!vacante) {
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth={700} mx="auto" mt={4} p={4} boxShadow={3} borderRadius={3} bgcolor="#fff">
      <Typography variant="h5" gutterBottom>
        Postular a: {vacante.titulo || 'Vacante'}
      </Typography>

      <Typography variant="body1">
        <strong>Empresa:</strong> {vacante.tenant?.name}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <strong>Cargo:</strong> {vacante.cargo?.nombre}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} mt={3}>
        <TextField
          label="Mensaje (opcional)"
          multiline
          rows={4}
          fullWidth
          value={mensaje}
          onChange={e => setMensaje(e.target.value)}
          margin="normal"
          placeholder="Cuéntanos por qué te interesa esta vacante"
        />

        <FormControl fullWidth margin="normal">
          <InputLabel id="fuente-label">¿Cómo te enteraste?</InputLabel>
          <Select
            labelId="fuente-label"
            value={fuente}
            onChange={e => setFuente(e.target.value)}
            label="¿Cómo te enteraste?"
          >
            <MenuItem value="web">Web</MenuItem>
            <MenuItem value="referido">Referido</MenuItem>
            <MenuItem value="otro">Otro</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="URL adicional de CV (opcional)"
          type="url"
          fullWidth
          value={cvExtraUrl}
          onChange={e => setCvExtraUrl(e.target.value)}
          margin="normal"
          placeholder="https://..."
        />

        {/* 🧩 Sección de preguntas */}
        {preguntas.length > 0 && (
          <>
            <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
              Preguntas del cargo
            </Typography>

            {preguntas.map(p => (
              <Paper key={p.id} sx={{ p: 2, mb: 2 }}>
                <Typography variant="subtitle1">{p.texto}</Typography>

                {p.tipo === 'multiple_choice' && (
                  <RadioGroup
                    value={respuestas[p.id] || ''}
                    onChange={e => handleChangeRespuesta(p.id, e.target.value, p.tipo)}
                  >
                    {JSON.parse(p.opciones || '[]').map((opt, idx) => (
                      <FormControlLabel key={idx} value={opt} control={<Radio />} label={opt} />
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
                              onChange={() => handleChangeRespuesta(p.id, opt, p.tipo)}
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
                    onChange={e => handleChangeRespuesta(p.id, e.target.value, p.tipo)}
                    sx={{ mt: 1 }}
                  />
                )}
              </Paper>
            ))}
          </>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? 'Enviando...' : 'Enviar Postulación'}
        </Button>
      </Box>
    </Box>
  );
}
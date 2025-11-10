import { useState, useEffect } from 'react';
import { getCurrentCandidato, getMisPostulaciones, uploadAvatar, uploadCV } from '../../../services/candidatosService';
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Divider,
    Chip,
    Link,
    Stack,
    Avatar,
    Button,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton
} from '@mui/material';
//import './InicioCandidato.css'
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import BusinessIcon from '@mui/icons-material/Business';
import DateRangeIcon from '@mui/icons-material/DateRange';
import CloseIcon from '@mui/icons-material/Close';

export default function InicioCandidato() {
    const [candidato, setCandidato] = useState(null);
    const [postulaciones, setPostulaciones] = useState([]);
    const [openCvViewer, setOpenCvViewer] = useState(false);
    const [, setLoading] = useState(true);
    const [subiendo, setSubiendo] = useState(false);
    const API_URL = 'http://localhost:4050';

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getCurrentCandidato();
                console.log('👤 Candidato:', data.candidato); // 👉 revisar este log
                const p = await getMisPostulaciones();
                setCandidato(data.candidato);
                setPostulaciones(Array.isArray(p) ? p : p.postulaciones || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    function getExtension(url = '') {
        return url.split('.').pop()?.toLowerCase() || '';
    }

    //const extension = getExtension(candidato?.cvUrl);
    const extension = candidato?.cvUrl ? getExtension(candidato.cvUrl) : '';
    const cvFullUrl = candidato?.cvUrl ? `${API_URL}/public/archivos/${candidato.cvUrl}` : '';

    // console.log('candidato', candidato);

    async function handleAvatarChange(e) {
        const file = e.target.files?.[0];
        if (!file) return;

        setSubiendo(true);

        try {
            const result = await uploadAvatar(file);
            console.log('✅ Avatar subido:', result);

            // Re-fetch para obtener el nuevo avatarFilename
            const updated = await getCurrentCandidato();
            setCandidato(updated.candidato);
        } catch (error) {
            alert(error.message || 'Error al subir el avatar');
        } finally {
            setSubiendo(false);
        }
    }

    if (!candidato) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="80dvh"
                sx={{ backgroundColor: '#f9fafc' }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ p: 4, backgroundColor: '#f9fafc', minHeight: '80dvh' }}>

            {/* 🧍 Perfil del Candidato */}
            <Card sx={{ mb: 4, borderRadius: 3, boxShadow: 3 }}>
                <CardContent>
                    <Typography variant="h5" gutterBottom>
                        Mi perfil
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>

                        <Avatar
                            src={
                                candidato.avatarFilename
                                    ? `${API_URL}/public/avatars/${candidato.avatarFilename}?t=${Date.now()}`
                                    : undefined
                            }
                            alt={candidato.nombre}
                            sx={{ width: 100, height: 100, fontSize: 36 }}
                        >
                            {candidato.nombre?.[0] ?? '?'}
                        </Avatar>

                        <label htmlFor="avatar-upload">
                            <input
                                id="avatar-upload"
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleAvatarChange}
                            />
                            <Button
                                component="span"
                                variant="outlined"
                                size="small"
                                disabled={subiendo}
                            >
                                {subiendo ? 'Subiendo...' : 'Cambiar avatar'}
                            </Button>
                        </label>
                    </Stack>
                    <Typography><strong>Nombre:</strong> {candidato?.nombre}</Typography>
                    <Typography><strong>Email:</strong> {candidato?.email}</Typography>
                    <Typography><strong>Teléfono:</strong> {candidato?.telefono}</Typography>
                    {candidato?.cvUrl && (
                        <>
                            {extension === 'pdf' ? (
                                <>
                                    <Button
                                        variant="contained"
                                        onClick={() => setOpenCvViewer(true)}
                                        sx={{
                                            mt: 1,
                                            backgroundColor: '#1976d2',
                                            color: '#fff',
                                            '&:hover': {
                                                backgroundColor: '#115293',
                                            },
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            borderRadius: 2,
                                            px: 2,
                                            py: 1,
                                        }}
                                    >
                                        Ver CV
                                    </Button>

                                    <Dialog
                                        open={openCvViewer}
                                        onClose={() => setOpenCvViewer(false)}
                                        maxWidth="lg"
                                        fullWidth
                                    >
                                        <DialogTitle>
                                            Vista previa del CV
                                            <IconButton
                                                aria-label="cerrar"
                                                onClick={() => setOpenCvViewer(false)}
                                                sx={{
                                                    position: 'absolute',
                                                    right: 8,
                                                    top: 8,
                                                }}
                                            >
                                                <CloseIcon />
                                            </IconButton>
                                        </DialogTitle>

                                        <DialogContent dividers>
                                            <iframe
                                                src={cvFullUrl}
                                                width="100%"
                                                height="600px"
                                                style={{ border: 'none' }}
                                                title="Vista previa del CV"
                                            />
                                        </DialogContent>
                                    </Dialog>
                                </>
                            ) : (
                                <Button
                                    variant="contained"
                                    onClick={() => window.open(cvFullUrl, '_blank')}
                                    sx={{
                                        mt: 1,
                                        backgroundColor: '#1976d2',
                                        color: '#fff',
                                        '&:hover': {
                                            backgroundColor: '#115293',
                                        },
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        borderRadius: 2,
                                        px: 2,
                                        py: 1,
                                    }}
                                >
                                    Descargar CV
                                </Button>
                            )}

                            {/* Sección para actualizar CV - siempre se muestra */}
                            <Box mt={2}>
                                <Typography variant="subtitle2" gutterBottom fontWeight={600}>
                                    Actualizar CV
                                </Typography>

                                <Button
                                    variant="contained"
                                    component="label"
                                    disabled={subiendo}
                                    sx={{
                                        mt: 1,
                                        backgroundColor: '#1976d2',
                                        color: '#fff',
                                        '&:hover': {
                                            backgroundColor: '#115293',
                                            color: '#fff',
                                        },
                                        '&.Mui-disabled': {
                                            backgroundColor: '#1976d2',
                                            color: '#fff',
                                            opacity: 0.7, // opcional: para mostrar que está deshabilitado
                                        },
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        borderRadius: 2,
                                        px: 2,
                                        py: 1,
                                    }}
                                >
                                    {subiendo ? 'Subiendo...' : 'Seleccionar nuevo archivo'}

                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        hidden
                                        onChange={async (e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;

                                            const allowedTypes = [
                                                'application/pdf',
                                                'application/msword',
                                                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                                            ];

                                            if (!allowedTypes.includes(file.type)) {
                                                alert('Formato no válido. Solo PDF o Word.');
                                                return;
                                            }

                                            try {
                                                setSubiendo(true);
                                                const res = await uploadCV(file);
                                                alert('CV actualizado correctamente');

                                                const updated = await getCurrentCandidato();
                                                setCandidato(updated.candidato);
                                            } catch (err) {
                                                alert(err.message || 'Error al subir el nuevo CV');
                                            } finally {
                                                setSubiendo(false);
                                            }
                                        }}
                                    />
                                </Button>

                            </Box>
                        </>
                    )}

                    {candidato?.perfil && (
                        <>
                            <Divider sx={{ my: 2 }} />
                            <Typography variant="subtitle1" gutterBottom>
                                Sobre mí
                            </Typography>
                            <Typography>{candidato.perfil.sobreMi}</Typography>
                            <Typography sx={{ mt: 1 }}>
                                <strong>Habilidades:</strong> {candidato.perfil.habilidades?.join(', ')}
                            </Typography>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* 📄 Mis Postulaciones */}
            <Typography variant="h6" gutterBottom>
                📄 Mis Postulaciones
            </Typography>

            {postulaciones.length === 0 ? (
                <Typography color="text.secondary">No tenés postulaciones aún.</Typography>
            ) : (
                <Grid container spacing={3}>
                    {postulaciones.map((p, i) => (
                        <Grid item xs={12} md={6} lg={4} key={i}>
                            <Card
                                sx={{
                                    p: 2,
                                    borderRadius: 3,
                                    boxShadow: 2,
                                    '&:hover': { boxShadow: 5, transform: 'translateY(-2px)', transition: '0.2s' },
                                }}
                            >
                                <CardContent>
                                    <Typography variant="h6" sx={{ mb: 1 }}>
                                        <WorkOutlineIcon fontSize="small" sx={{ mr: 1 }} />
                                        Cargo: {p.vacante?.cargo?.nombre || 'Vacante sin título'}
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ mb: 1 }}>
                                        <BusinessIcon fontSize="small" sx={{ mr: 0.5 }} />
                                        Empresa: {p.vacante?.tenant?.name || 'Empresa desconocida'}
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ mb: 1 }}>
                                        <DateRangeIcon fontSize="small" sx={{ mr: 0.5 }} />
                                        Fecha: {new Date(p.createdAt).toLocaleDateString()}
                                    </Typography>

                                    <Divider sx={{ my: 1 }} />
                                    <Chip
                                        label={p.estado.toUpperCase()}
                                        color={p.estado === 'postulado' ? 'primary' : 'success'}
                                        size="small"
                                        sx={{ fontWeight: 'bold' }}
                                    />
                                    {p.mensaje && (
                                        <Typography sx={{ mt: 1 }} color="text.secondary">
                                            “{p.mensaje}”
                                        </Typography>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
}

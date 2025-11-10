import { useState } from 'react';
import {
    Box, Button, Container, TextField, Typography, CircularProgress,
    Paper
} from '@mui/material';
import { registerCandidato, uploadTempCV } from '../../../services/candidatosService';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { IconButton, InputAdornment } from '@mui/material';
import { Eye, EyeOff } from 'lucide-react'; // o del ícono que estés usando

export default function RegistroCandidato() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        telefono: '',
        cvUrl: '',
    });
    const [cvFile, setCvFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false); // 👈 este es el toggle
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await registerCandidato(form);
            toast.success('Registro exitoso, ahora podés iniciar sesión');
            navigate('/login');
        } catch (err) {
            toast.error(err.message || 'Error al registrar');
        } finally {
            setLoading(false);
        }
    }

    const handleCVUpload = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error('Formato no válido. Solo PDF o Word.');
            return;
        }

        try {
            setLoading(true);
            const res = await uploadTempCV(file);
            toast.success('CV subido correctamente');
            setForm(prev => ({ ...prev, cvUrl: res.filename }));
            setCvFile(file); // para mostrar el nombre del archivo
        } catch (err) {
            toast.error(err.message || 'Error al subir el CV');
        } finally {
            setLoading(false);
        }
    };


    return (
        <Box
            sx={{
                minHeight: '100dvh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: 'linear-gradient(135deg, #f2f4f8 0%, #e9ecf3 100%)',
                p: 2,
            }}
        >
            <Container maxWidth="xs">
                <Paper
                    elevation={6}
                    sx={{
                        p: 4,
                        borderRadius: 4,
                        boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
                    }}
                >
                    <Typography
                        variant="h5"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 600, mb: 3 }}
                    >
                        📝 Registro de Candidato
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <TextField
                            label="Nombre completo"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />

                        <TextField
                            label="Email"
                            type="email"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />

                        <TextField
                            label="Contraseña"
                            type={showPassword ? 'text' : 'password'}
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            required
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            edge="end"
                                            aria-label="Mostrar u ocultar contraseña"
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            label="Teléfono"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={form.telefono}
                            onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                        />

                        <Box mt={2}>
                            <Typography variant="subtitle2" gutterBottom fontWeight={500}>
                                Subir CV (PDF o Word) <span style={{ fontSize: '0.8em', color: '#666' }}>(opcional)</span>
                            </Typography>

                            <Button
                                variant="outlined"
                                component="label"
                                fullWidth
                                disabled={loading}
                                sx={{ textTransform: 'none' }}
                            >
                                {cvFile ? `📄 ${cvFile.name}` : 'Seleccionar archivo'}

                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    hidden
                                    onChange={handleCVUpload}
                                />
                            </Button>

                            {form.cvUrl && (
                                <Typography variant="caption" color="success.main">
                                    Archivo subido correctamente ✅
                                </Typography>
                            )}
                        </Box>

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            color="primary"
                            disabled={loading}
                            sx={{
                                mt: 3,
                                py: 1.2,
                                fontWeight: 600,
                                borderRadius: 3,
                                background: 'linear-gradient(90deg, #1976d2, #1565c0)',
                                '&:hover': { background: 'linear-gradient(90deg, #1565c0, #0d47a1)' },
                            }}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'REGISTRARSE'}
                        </Button>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
}

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { loginCandidato } from '../../../services/candidatosService'; // 👈 usarás tu login del backend
import { toast } from 'react-toastify';
import { IconButton, InputAdornment, TextField } from '@mui/material';
import { Link } from 'react-router-dom';

export default function LoginCandidatoForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const togglePassword = () => setShowPassword(prev => !prev);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        if (!email.trim()) newErrors.email = 'El correo es requerido';
        if (!password.trim()) newErrors.password = 'La contraseña es requerida';
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        try {
            const result = await loginCandidato(email, password); // 👈 capturás resultado
            //console.log('🔐 Respuesta login:', result);

            // Guardás tipo de usuario en localStorage
            localStorage.setItem('tipoUsuario', 'candidato'); // lo sabés porque usaste ese endpoint
            localStorage.setItem('usuario', JSON.stringify(result.payload || {}));

            toast.success('Inicio de sesión exitoso');

            // Redirigís al inicio (compartido)
            //navigate('/inicio');
            navigate('/candidato/inicio'); // ✅ Esto usa el layout y ruta del candidato
        } catch (err) {
            toast.error(err.message || 'Error al iniciar sesión');
        }
    };


    return (
        <form className="login-form" onSubmit={handleSubmit}>
            <h2 className="login-title">Iniciar Sesión</h2>

            <div className="login-fields">
                {/* EMAIL */}
                <div className="input-group">
                    <TextField
                        label="Correo electrónico"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                {/* PASSWORD */}
                <div className="input-group">
                    <TextField
                        label="Contraseña"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={Boolean(errors.password)}
                        helperText={errors.password}
                        fullWidth
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        onClick={togglePassword}
                                        edge="end"
                                        aria-label="Mostrar u ocultar contraseña"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                    {errors.password && <span className="error-text">{errors.password}</span>}
                </div>
            </div>

            <button type="submit" className="submit-button">Ingresar</button>


            <p style={{ marginTop: '1rem', fontSize: '1rem', textAlign: 'center' }}>
                ¿No tenés cuenta?{' '}
                <Link to="/registro" style={{ fontWeight: 'bold', color: '#007bff', textDecoration: 'none' }}>
                    Registrate
                </Link>
            </p>

        </form>
    );
}

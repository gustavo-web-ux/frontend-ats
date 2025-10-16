import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../../services/authService'; // 👈 Importás la función
import { toast } from 'react-toastify'; // 👈 al inicio

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({ email: '', password: '' });
    //const [tenantSlug, setTenantSlug] = useState('');
    const [, setApiError] = useState('');
    const navigate = useNavigate();
    const togglePassword = () => setShowPassword((prev) => !prev);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');

        const newErrors = {};
        if (!email.trim()) newErrors.email = 'El correo es requerido';
        if (!password.trim()) newErrors.password = 'La contraseña es requerida';
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        try {
            await loginUser(email, password);
            navigate('/inicio');
        } catch (err) {
            console.log(err);

            // Intenta leer el mensaje desde el backend
            //const backendMessage = err;
            const messageToShow = err.message || 'Ocurrió un error al iniciar sesión';

            // Si no existe, muestra uno genérico
            //const messageToShow = backendMessage ;

            toast.error(messageToShow); // 👈 muestra el toast

            setApiError(err.message);
        }
    };

    return (
        <form className="login-form" onSubmit={handleSubmit}>
            <h2 className="login-title">Iniciar Sesión</h2>

            <div className="login-fields">

                {/* EMAIL */}
                <div className="input-group">
                    <input
                        type="email"
                        autoComplete="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                {/* CONTRASEÑA */}
                <div className="input-group">
                    <div className="password-wrapper">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={errors.password ? 'input-error' : ''}
                        />
                        <button
                            type="button"
                            className="toggle-password"
                            onClick={togglePassword}
                            aria-label="Mostrar u ocultar contraseña"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {errors.password && <span className="error-text">{errors.password}</span>}
                </div>

            </div>

            <button type="submit" className="submit-button">Ingresar</button>
        </form>
    );
}

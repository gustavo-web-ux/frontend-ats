import React from 'react';
import LoginCandidatoForm from '../components/LoginCandidatoForm';
import '../../styles/login.css';

export default function LoginCandidato() {
    return (
        <div className="login-container">
            <div className="login-left">
                <p style={{ color: "#0b0a0a", fontSize: "1.5rem", fontWeight: "700" }}>
                    Inicia sesión para postularte
                </p>
            </div>
            <div className="login-right">
                <LoginCandidatoForm />
            </div>
        </div>
    );
}

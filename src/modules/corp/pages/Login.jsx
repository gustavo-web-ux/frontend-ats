// src/pages/Login.jsx
import React from 'react';
import LoginForm from '../components/LoginForm';
import '../../styles/login.css';

export default function Login() {
    return (
        <div className="login-container">
            <div className="login-left">
                <h1>Bienvenido</h1>
                <p>Accede a tu cuenta para continuar</p>
            </div>
            <div className="login-right">
                <LoginForm />
            </div>
        </div>
    );
}

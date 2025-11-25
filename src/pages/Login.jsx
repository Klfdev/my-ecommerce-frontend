// src/pages/Login.jsx

import React from 'react';
import Header from '../components/shared/Header'; // Assumindo que Header está em shared
import Footer from '../components/shared/Footer'; // Assumindo que Footer está em shared
import LoginForm from '../components/auth/LoginForm'; // <-- NOVO: Importa o formulário

function Login() {
    return (
        <div className="login-page">
            {/* O Header e o Footer devem envolver o conteúdo principal da página */}
            <Header />
            
            <main className="container py-5">
                {/* auth-box para centralizar e estilizar o formulário */}
                <div className="auth-box">
                    {/* Renderiza o componente de Formulário de Login REAL */}
                    <LoginForm /> 
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Login;
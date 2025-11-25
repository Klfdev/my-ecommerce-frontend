// src/pages/Register.jsx

import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import RegisterForm from '../components/auth/RegisterForm'; // Importa o formulário

/**
 * @name Register
 * @description Página que hospeda o formulário de cadastro de novos usuários.
 */
function Register() {
    return (
        <div className="register-page">
            <Header />
            
            <main className="container py-5">
                {/* O auth-box é usado para centralizar e estilizar o formulário */}
                <div className="auth-box">
                    {/* Renderiza o componente de Formulário de Cadastro REAL */}
                    <RegisterForm /> 
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Register;
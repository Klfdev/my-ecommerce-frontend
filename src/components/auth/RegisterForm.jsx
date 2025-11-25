// src/components/auth/RegisterForm.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // <-- Adicionamos useNavigate para o redirecionamento
import { useAuth } from '../../context/AuthContext'; // <-- Importa o hook de autenticação

/**
 * @name RegisterForm
 * @description Componente de formulário controlado para registro de novos usuários.
 * Conectado ao AuthContext para gerenciar o processo de cadastro.
 */
function RegisterForm() {
    // 1. Hooks de Estado
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    // Removemos setSuccess, pois o redirecionamento do AuthContext é a confirmação.

    // 2. Conexão com o Router e o AuthContext
    const navigate = useNavigate(); // <-- Hook para navegação
    const { register } = useAuth(); // <-- Pega a função 'register' do contexto

    // 3. Função de tratamento de envio do formulário
    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setError('');
        
        // --- Validações ---
        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }
        if (password.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres.');
            return;
        }
        if (!name || !email) {
            setError('Por favor, preencha todos os campos.');
            return;
        }
        
        setLoading(true);

        try {
            // Chama a função 'register' do AuthContext, passando o 'navigate' para redirecionamento interno.
            await register(name, email, password, navigate); 
            
            // Em caso de sucesso, o AuthContext fará o redirecionamento para /login.
            
        } catch (regError) {
            // Se houver erro (ex: email já existe), ele é propagado aqui
            setError(regError.message || 'Falha desconhecida no cadastro.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-form-container">
            <h2>Criar Nova Conta</h2>
            
            {/* Exibe mensagem de erro */}
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="register-form">
                
                {/* Campo Nome */}
                <div className="form-group">
                    <label htmlFor="name">Nome Completo</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Seu Nome"
                    />
                </div>
                
                {/* Campo Email */}
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="seu@email.com"
                    />
                </div>

                {/* Campo Senha */}
                <div className="form-group">
                    <label htmlFor="password">Senha (mínimo 6 caracteres)</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="********"
                    />
                </div>
                
                {/* Campo Confirmação de Senha */}
                <div className="form-group">
                    <label htmlFor="confirmPassword">Confirmar Senha</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        placeholder="********"
                    />
                </div>

                {/* Botão de Envio */}
                <button type="submit" disabled={loading} className="submit-button">
                    {loading ? 'Cadastrando...' : 'Criar Conta'}
                </button>
            </form>
            
            {/* Opção de Login */}
            <p className="login-link">
                Já tem conta? <Link to="/login">Acesse sua conta</Link>
            </p>
        </div>
    );
}

export default RegisterForm;
// src/components/auth/LoginForm.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // <-- ADICIONA useNavigate
import { useAuth } from '../../context/AuthContext'; 

/**
 * @name LoginForm
 * @description Componente de formulário controlado para autenticação de usuário.
 * Conectado ao AuthContext para gerenciar o estado global de login.
 */
function LoginForm() {
    // 1. Hooks de Estado
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    // 2. Conexão com o Router e o AuthContext
    const navigate = useNavigate(); // <-- CHAMA O HOOK AQUI
    const { login } = useAuth(); 

    // 3. Função de tratamento de envio do formulário
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); 
        
        // Simples validação de campos
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return;
        }

        setLoading(true);

        try {
            // PASSA O HOOK 'navigate' COMO ARGUMENTO para a função de login do Context
            await login(email, password, navigate); 
            
            // Se o login for bem-sucedido, o redirecionamento é feito DENTRO do AuthContext.
            
        } catch (authError) {
            setError(authError.message || 'Falha desconhecida no login.'); 
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-form-container">
            <h2>Acessar Minha Conta</h2>
            
            {/* Exibe o erro de forma clara */}
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="login-form">
                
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
                    <label htmlFor="password">Senha</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="********"
                    />
                </div>

                {/* Botão de Envio */}
                <button type="submit" disabled={loading} className="submit-button">
                    {loading ? 'Carregando...' : 'Entrar'}
                </button>
            </form>
            
            {/* Opção de Cadastro */}
            <p className="register-link">
                Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
            </p>
        </div>
    );
}

export default LoginForm;
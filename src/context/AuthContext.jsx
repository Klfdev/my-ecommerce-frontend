// src/context/AuthContext.jsx

import React, { createContext, useState, useContext, useEffect } from 'react';
// Não precisamos importar useNavigate aqui

export const AuthContext = createContext();

// --- FUNÇÕES DE SIMULAÇÃO DE BACKEND ---

// Simulação de login
const authenticateUser = async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 500)); 
    if (email !== 'admin@snop.dev' || password !== '123456') {
        throw new Error('Email ou senha inválidos.');
    }
    return {
        token: 'fake-jwt-token-12345',
        userId: 'u123',
        name: 'Snop Dev',
        role: 'admin',
    };
};

// Simulação de registro
const registerNewUser = async (name, email, password) => {
    await new Promise(resolve => setTimeout(resolve, 500)); 

    // Simulação de falha: Email já cadastrado
    if (email === 'admin@snop.dev') {
        throw new Error('Este email já está cadastrado.');
    }
    
    // Simulação de sucesso
    return { success: true };
};


export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Efeito para verificar sessão no localStorage
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user_session'));
        if (storedUser && storedUser.token) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    // --- FUNÇÕES DE CONTEXTO ---

    const login = async (email, password, navigate) => {
        setLoading(true);
        try {
            const userData = await authenticateUser(email, password);
            setUser(userData);
            localStorage.setItem('user_session', JSON.stringify(userData));
            
            if (navigate) {
                navigate('/'); 
            }
            return userData;
        } catch (error) {
            setUser(null);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = (navigate) => { 
        setUser(null);
        localStorage.removeItem('user_session');
        if (navigate) {
            navigate('/login'); 
        }
    };

    // FUNÇÃO DE REGISTRO
    const register = async (name, email, password, navigate) => {
        setLoading(true);
        try {
            await registerNewUser(name, email, password);

            // Redireciona para o login após o sucesso
            if (navigate) {
                navigate('/login'); 
            }
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // Objeto de valor FINAL (EXPORTA AS 3 FUNÇÕES)
    const contextValue = {
        user,
        isLoggedIn: !!user,
        isAdmin: user && user.role === 'admin',
        loading,
        login, 
        logout,
        register, // <--- FUNÇÃO REGISTER AGORA ESTÁ EXPORTADA!
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
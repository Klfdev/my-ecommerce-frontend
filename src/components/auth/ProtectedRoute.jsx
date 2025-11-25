// src/components/auth/ProtectedRoute.jsx

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // Importa a lógica de autenticação

/**
 * @name ProtectedRoute
 * @description Componente wrapper que verifica o status de autenticação e permissão (role).
 * Redireciona usuários não autorizados para a página de Login.
 * @param {boolean} isAdminRoute - Se a rota exige a permissão de 'admin'.
 * @param {React.ReactNode} children - O componente filho (a página) a ser renderizado.
 */
const ProtectedRoute = ({ isAdminRoute = false, children }) => {
    // Pega o estado atual do usuário e o status de carregamento
    const { isLoggedIn, isAdmin, loading } = useAuth();
    // Pega a localização atual para retornar para ela após o login
    const location = useLocation();

    // 1. Enquanto o estado de autenticação está sendo checado (ex: verificando localStorage)
    if (loading) {
        // Você pode retornar um componente de Spinner de Carregamento aqui
        return <div style={{ textAlign: 'center', padding: '100px' }}>Carregando Permissões...</div>;
    }

    // 2. Verifica se o usuário não está logado
    if (!isLoggedIn) {
        // Redireciona para o login, passando o estado 'from' para que o usuário volte após logar
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 3. Verifica se a rota exige ser Admin, mas o usuário não é
    if (isAdminRoute && !isAdmin) {
        // Redireciona para a home ou para uma página de "Acesso Negado"
        return <Navigate to="/" replace />; 
    }

    // 4. Se logado e com permissão, renderiza o componente filho (a página de administração)
    return children;
};

export default ProtectedRoute;
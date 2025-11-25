// src/components/auth/LogoutButton.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../../context/AuthContext'; // Importa a lógica de logout

/**
 * @name LogoutButton
 * @description Botão que desconecta o usuário e limpa a sessão.
 * É renderizado condicionalmente pelo Header.jsx.
 */
function LogoutButton() {
    const navigate = useNavigate();
    // Apenas pega a função logout (não precisamos do isLoggedIn aqui)
    const { logout } = useAuth(); 
    
    // A lógica de "se não logado, retorna null" foi movida para o componente pai (Header.jsx)

    const handleLogout = () => {
        // Chama a função logout do contexto, passando o navigate para redirecionar para /login
        logout(navigate); 
    };

    return (
        <button 
            onClick={handleLogout} 
            className="nav-item logout-button header-logout-btn" // Adicionado classe helper para CSS
            style={{ 
                background: 'none', 
                border: 'none', 
                color: 'white', 
                cursor: 'pointer',
                fontSize: '1rem',
                padding: '0' // Garante que se alinhe como um link
            }}
        >
            Sair
        </button>
    );
}

export default LogoutButton;
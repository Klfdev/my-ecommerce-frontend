// src/components/shared/Header.jsx

import React, { useState } from 'react'; // <-- NOVO: Importa useState
import { Link } from 'react-router-dom'; 
import { useCart } from '../../context/CartContext'; // Para o contador do carrinho
import { useAuth } from '../../context/AuthContext'; // Para o estado de login e admin
import LogoutButton from '../auth/LogoutButton'; // Botão Sair


// Ícone do Carrinho
const CartIcon = () => <span>🛒</span>;


/**
 * @name Header
 * @description Componente de Cabeçalho/Barra de Navegação.
 * Gerencia a navegação, o estado de autenticação/carrinho e a responsividade (Menu Hamburguer).
 */
function Header() {
    // 1. Acessa o estado real do carrinho
    const { cartCount } = useCart(); 
    
    // 2. Acessa o estado real do usuário e as permissões
    const { isLoggedIn, isAdmin } = useAuth(); // Usando dados reais

    // 3. NOVO: Estado para gerenciar a abertura/fechamento do menu
    const [isMenuOpen, setIsMenuOpen] = useState(false); 

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="main-header">
            <nav className="navbar">
                
                {/* 1. Logo/Link para a Home */}
                <div className="navbar-brand">
                    <Link to="/" className="logo-link">
                        <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}> 
                            🛍️ Snopdev Store
                        </span>
                    </Link>
                </div>

                {/* NOVO: Botão Hamburguer (usado para abrir/fechar o menu no mobile) */}
                <button className="menu-toggle" onClick={toggleMenu}>
                    {/* Se o menu estiver aberto, mostra 'X', senão, mostra '☰' */}
                    {isMenuOpen ? '✕' : '☰'} 
                </button> 

                {/* 2. Links de Navegação Primária */}
                {/* NOVO: Adiciona a classe 'open' se isMenuOpen for true */}
                <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
                    <Link to="/" className="nav-item" onClick={toggleMenu}>Início</Link>
                    <Link to="/produtos" className="nav-item" onClick={toggleMenu}>Produtos</Link>
                    
                    {/* ATALHO CONDIOCIONAL PARA ADMINISTRAÇÃO */}
                    {isAdmin && (
                        <Link to="/admin/add-product" className="nav-item admin-link" onClick={toggleMenu}>
                            ➕ Novo Produto
                        </Link>
                    )}
                </div>

                {/* 3. Ações do Usuário (Conta e Carrinho) */}
                {/* NOVO: Adiciona a classe 'open' se isMenuOpen for true */}
                <div className={`navbar-actions ${isMenuOpen ? 'open' : ''}`}>
                    
                    {/* Link de Login ou Logout/Perfil */}
                    {isLoggedIn ? (
                        // Se logado: Usa DIV com flexbox para garantir que Minha Conta e Sair fiquem lado a lado
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }} className="logged-in-actions">
                            <Link to="/minha-conta" className="nav-item">
                                Minha Conta
                            </Link>
                            <LogoutButton /> {/* Botão de Sair */}
                        </div>
                    ) : (
                        // Se deslogado: Exibe Fazer Login
                        <Link to="/login" className="nav-item" onClick={toggleMenu}>
                            Fazer Login
                        </Link>
                    )}
                    
                    {/* Link do Carrinho com Contador REAL */}
                    <Link to="/carrinho" className="cart-link" onClick={toggleMenu}>
                        <CartIcon />
                        {cartCount > 0 && (
                            <span className="cart-badge">{cartCount}</span>
                        )}
                    </Link>

                </div>
                {/* 2. Links de Navegação Primária */}
                <div className="navbar-links">
                    <Link to="/" className="nav-item">Início</Link>
                    <Link to="/produtos" className="nav-item">Produtos</Link>
                    
                    {/* ATALHOS CONDIOCIONAIS PARA ADMINISTRAÇÃO */}
                    {isAdmin && (
                        <>
                            {/* NOVO ATALHO: GESTÃO DE PRODUTOS */}
                            <Link to="/admin/products" className="nav-item admin-link">
                                📊 Gerenciar Produtos
                            </Link>
                            {/* ATALHO EXISTENTE: Adicionar Novo */}
                            <Link to="/admin/add-product" className="nav-item admin-link">
                                ➕ Novo Produto
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Header;
// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Importação do Provider do Carrinho
import { CartProvider } from './context/CartContext'; 
// NOVO: Importação do Provider de Autenticação
import { AuthProvider } from './context/AuthContext'; 

// --- Importações de Estilos Globais ---
import './index.css'; 
import './assets/styles/Header.css'; 
import './assets/styles/ProductList.css'; 
import './assets/styles/AuthForms.css';
import './assets/styles/ProductDetail.css'; 
import './assets/styles/Cart.css'; 
import './assets/styles/Admin.css';
import './assets/styles/UserProfile.css';
import { ProductProvider } from './context/ProductContext';
// --------------------------------------

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 1. AuthProvider (Nível mais alto, necessário para proteção de rotas) */}
    <AuthProvider>
        {/* 2. ProductProvider (Centraliza o catálogo de dados, essencial para o fluxo) */}
        <ProductProvider>
            {/* 3. CartProvider (Precisa do catálogo para verificar estoque, embora não seja estritamente necessário para este mock) */}
            <CartProvider> 
                <App />
            </CartProvider>
        </ProductProvider>
    </AuthProvider>
  </React.StrictMode>
);
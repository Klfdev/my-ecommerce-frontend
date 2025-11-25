// src/App.js

import React from 'react';
import { 
    BrowserRouter as Router, 
    Routes, 
    Route 
} from 'react-router-dom';

// Importação das Páginas
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart'; 
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout'; 
import OrderConfirmation from './pages/OrderConfirmation'; 
import ProductAdmin from './pages/ProductAdmin'; 
import UserProfile from './pages/UserProfile'; // <-- IMPORTAÇÃO ATIVA
import ProductManagement from './pages/ProductManagement'; 

// Importação do Componente de Proteção
import ProtectedRoute from './components/auth/ProtectedRoute'; 


function App() {
    return (
        <Router>
            <Routes>
                
                {/* ROTAS PÚBLICAS GERAIS */}
                <Route path="/" element={<Home />} />
                <Route path="/produtos" element={<ProductList />} />
                <Route path="/produto/:id" element={<ProductDetail />} />
                
                {/* ROTAS DE COMPRA */}
                <Route path="/carrinho" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} /> 
                
                {/* ROTAS DE AUTENTICAÇÃO */}
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Register />} />

                {/* ROTA PROTEGIDA POR LOGIN (Minha Conta) */}
                <Route path="/minha-conta" element={
                    // Proteção: Exige apenas que o usuário esteja logado (isLoggedIn: true)
                    <ProtectedRoute> 
                        <UserProfile /> 
                    </ProtectedRoute>
                } />

                {/* ROTAS PROTEGIDAS POR ROLE (ADMIN) */}
                <Route path="/admin/add-product" element={
                    <ProtectedRoute isAdminRoute={true}>
                        <ProductAdmin />
                    </ProtectedRoute>
                } />
                
                <Route path="/admin/products" element={
                    <ProtectedRoute isAdminRoute={true}>
                        <ProductManagement /> 
                    </ProtectedRoute>
                } />

                {/* Rotas de fallback ou 404 */}
                <Route path="*" element={<NotFoundPage />} /> 
                
            </Routes>
        </Router>
    );
}

// Componente simples para a página 404
function NotFoundPage() {
    return (
        <div style={{ textAlign: 'center', padding: '100px' }}>
            <h1>404 | Página Não Encontrada</h1>
        </div>
    );
}

export default App;
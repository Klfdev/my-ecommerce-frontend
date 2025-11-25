// src/pages/OrderConfirmation.jsx

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';

// Formatação de moeda
const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

/**
 * @name OrderConfirmation
 * @description Exibe a mensagem de sucesso e o resumo dos dados após o checkout.
 */
function OrderConfirmation() {
    // 1. Usa useLocation para acessar os dados passados na navegação (state)
    const location = useLocation();
    const orderData = location.state ? location.state.orderData : null;
    
    // Simula um ID de confirmação (em produção, viria do backend)
    const orderId = orderData ? 'SNOP' + Math.floor(Math.random() * 90000 + 10000) : 'N/A';

    // Se não houver dados de pedido, mostra uma mensagem de erro
    if (!orderData) {
        return (
            <>
                <Header />
                <main className="container confirmation-error">
                    <h1>Erro ao Carregar Pedido</h1>
                    <p>Não foi possível encontrar os detalhes da sua compra. Por favor, verifique seu e-mail.</p>
                    <Link to="/" className="back-to-home-button">Voltar para a Home</Link>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <div className="confirmation-page">
            <Header />
            
            <main className="container confirmation-main">
                <div className="confirmation-box">
                    <h1>✅ Pedido Recebido com Sucesso!</h1>
                    <p className="order-message">Obrigado por sua compra! Seu pedido está sendo processado.</p>
                    
                    <h2 className="order-id">Número do Pedido: {orderId}</h2>

                    {/* Resumo Básico do Pedido */}
                    <div className="summary-details">
                        <h3>Resumo dos Itens</h3>
                        <ul className="item-list">
                            {orderData.items.map(item => (
                                <li key={item.productId} className="item-line">
                                    <span>{item.name} (x{item.quantity})</span>
                                    <span>{formatCurrency(item.price * item.quantity)}</span>
                                </li>
                            ))}
                        </ul>
                        
                        <div className="total-line">
                            <strong>Total Pago:</strong>
                            <strong>{formatCurrency(orderData.totalAmount)}</strong>
                        </div>
                    </div>
                    
                    {/* Botões de Ação */}
                    <div className="confirmation-actions">
                        <Link to="/produtos" className="continue-shopping-button">
                            Continuar Comprando
                        </Link>
                        {/* No futuro: Link para /minha-conta/pedidos */}
                    </div>
                </div>
            </main>
            
            <Footer />
        </div>
    );
}

export default OrderConfirmation;
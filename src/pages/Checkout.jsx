// src/pages/Checkout.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import { useCart } from '../context/CartContext'; // Importa o hook do carrinho

const API_ORDER_URL = 'http://localhost:3000/api/orders'; // Endpoint futuro

function Checkout() {
    const navigate = useNavigate();
    const { cartItems, cartTotal, clearCart } = useCart();
    
    // Estados para o Formulário de Envio
    const [shippingInfo, setShippingInfo] = useState({
        fullName: '',
        email: '',
        address: '',
        city: '',
        zipCode: '',
        country: 'Brasil',
    });

    // Estados para o Formulário de Pagamento (Simulado)
    const [paymentInfo, setPaymentInfo] = useState({
        method: 'credit_card',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
    });
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Se o carrinho estiver vazio, redireciona para a lista de produtos
    if (cartItems.length === 0) {
        // Redireciona imediatamente para evitar que o usuário tente finalizar a compra com carrinho vazio
        return (
            <div className="checkout-redirect-message">
                <p>Seu carrinho está vazio. Redirecionando para a loja...</p>
                {setTimeout(() => navigate('/produtos'), 1500)}
            </div>
        );
    }

    const handleShippingChange = (e) => {
        const { name, value } = e.target;
        setShippingInfo(prev => ({ ...prev, [name]: value }));
    };

    const handlePaymentChange = (e) => {
        const { name, value } = e.target;
        setPaymentInfo(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmitOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // 1. Monta o Objeto do Pedido
        const orderData = {
            shipping: shippingInfo,
            payment: paymentInfo,
            items: cartItems.map(item => ({
                productId: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
            })),
            totalAmount: cartTotal,
            orderDate: new Date().toISOString(),
        };

        try {
            // 2. SIMULAÇÃO de Envio ao Backend (Rota /api/orders)
            const response = await fetch(API_ORDER_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 'Authorization': 'Bearer <token_do_usuario>' // Necessário para autenticação
                },
                body: JSON.stringify(orderData),
            });

            if (!response.ok) {
                // Se a API retornar um erro (ex: 400, 500)
                const errorData = await response.json();
                throw new Error(errorData.message || 'Falha ao processar o pedido. Tente novamente.');
            }

            // const orderConfirmation = await response.json();
            
            // 3. Sucesso: Limpar Carrinho e Redirecionar
            clearCart(); // Limpa o carrinho no Context
            
            // Redireciona para uma tela de confirmação (a ser criada)
            alert('🎉 Pedido realizado com sucesso! Em breve você será redirecionado para a tela de confirmação.');
            navigate('/order-confirmation', { state: { orderData } });

        } catch (apiError) {
            console.error('Erro no Checkout:', apiError);
            setError(`Erro ao finalizar a compra: ${apiError.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <Header />
            
            <main className="container py-5 checkout-main">
                <h1 className="checkout-title">Finalização de Compra</h1>
                
                {error && <p className="error-message">{error}</p>}
                
                <form onSubmit={handleSubmitOrder} className="checkout-form-grid">
                    
                    {/* ---------------------------------------------------- */}
                    {/* 1. INFORMAÇÕES DE ENVIO E USUÁRIO                      */}
                    {/* ---------------------------------------------------- */}
                    <section className="shipping-details card">
                        <h2>1. Detalhes do Envio</h2>
                        
                        {/* Nome Completo */}
                        <div className="form-group">
                            <label htmlFor="fullName">Nome Completo</label>
                            <input type="text" id="fullName" name="fullName" value={shippingInfo.fullName} onChange={handleShippingChange} required />
                        </div>
                        
                        {/* Email */}
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" value={shippingInfo.email} onChange={handleShippingChange} required />
                        </div>
                        
                        {/* Endereço */}
                        <div className="form-group">
                            <label htmlFor="address">Endereço (Rua, Número)</label>
                            <input type="text" id="address" name="address" value={shippingInfo.address} onChange={handleShippingChange} required />
                        </div>
                        
                        {/* Cidade e CEP */}
                        <div className="form-group-row">
                            <div className="form-group">
                                <label htmlFor="city">Cidade</label>
                                <input type="text" id="city" name="city" value={shippingInfo.city} onChange={handleShippingChange} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="zipCode">CEP</label>
                                <input type="text" id="zipCode" name="zipCode" value={shippingInfo.zipCode} onChange={handleShippingChange} required />
                            </div>
                        </div>
                        
                    </section>
                    
                    {/* ---------------------------------------------------- */}
                    {/* 2. INFORMAÇÕES DE PAGAMENTO                           */}
                    {/* ---------------------------------------------------- */}
                    <section className="payment-details card">
                        <h2>2. Informações de Pagamento</h2>
                        
                        {/* Seleção do Método */}
                        <div className="form-group">
                            <label htmlFor="method">Método de Pagamento</label>
                            <select id="method" name="method" value={paymentInfo.method} onChange={handlePaymentChange} required>
                                <option value="credit_card">Cartão de Crédito</option>
                                <option value="boleto">Boleto Bancário</option>
                                <option value="pix">PIX</option>
                            </select>
                        </div>
                        
                        {/* Campos do Cartão (Exibidos condicionalmente) */}
                        {paymentInfo.method === 'credit_card' && (
                            <>
                                <div className="form-group">
                                    <label htmlFor="cardNumber">Número do Cartão</label>
                                    <input type="text" id="cardNumber" name="cardNumber" value={paymentInfo.cardNumber} onChange={handlePaymentChange} required />
                                </div>
                                <div className="form-group-row">
                                    <div className="form-group">
                                        <label htmlFor="expiryDate">Vencimento (MM/AA)</label>
                                        <input type="text" id="expiryDate" name="expiryDate" value={paymentInfo.expiryDate} onChange={handlePaymentChange} required />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="cvv">CVV</label>
                                        <input type="text" id="cvv" name="cvv" value={paymentInfo.cvv} onChange={handlePaymentChange} required />
                                    </div>
                                </div>
                            </>
                        )}
                        
                    </section>
                    
                    {/* ---------------------------------------------------- */}
                    {/* 3. RESUMO DO PEDIDO E BOTÃO FINALIZAR                  */}
                    {/* ---------------------------------------------------- */}
                    <aside className="order-summary card">
                        <h2>3. Resumo do Pedido</h2>
                        
                        <div className="summary-details">
                            {cartItems.map(item => (
                                <div key={item.id} className="summary-item">
                                    <span>{item.name} (x{item.quantity})</span>
                                    <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="summary-total">
                            <strong>Total:</strong>
                            <strong>R$ {cartTotal.toFixed(2)}</strong>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="btn-checkout large-button" 
                            disabled={loading || cartItems.length === 0}
                        >
                            {loading ? 'Processando Pagamento...' : `Pagar R$ ${cartTotal.toFixed(2)}`}
                        </button>
                        
                        <small style={{ marginTop: '10px', display: 'block' }}>
                            Ao clicar em Pagar, você concorda com nossos termos.
                        </small>
                    </aside>

                </form>
            </main>
            
            <Footer />
        </div>
    );
}

export default Checkout;
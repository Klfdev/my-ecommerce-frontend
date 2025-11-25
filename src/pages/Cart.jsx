// src/pages/Cart.jsx

import React from 'react';
import { useCart } from '../context/CartContext'; // Importa o hook customizado
import { Link } from 'react-router-dom';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';


// Formatação de moeda
const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

/**
 * Componente Individual para cada Item no Carrinho
 */
const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    const handleQuantityChange = (e) => {
        const newQuantity = parseInt(e.target.value, 10);
        updateQuantity(item.id, newQuantity);
    };

    return (
        <div className="cart-item">
            <div className="item-details">
                <img 
                    src={`https://via.placeholder.com/100x70?text=${item.name.split(' ')[0]}`} 
                    alt={item.name} 
                    className="item-image"
                />
                <div className="info-text">
                    <Link to={`/produto/${item.id}`} className="item-name-link">{item.name}</Link>
                    <p className="item-price-unit">{formatCurrency(item.price)}</p>
                </div>
            </div>

            <div className="item-actions">
                <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={handleQuantityChange}
                    className="quantity-input"
                />
                <p className="item-subtotal">{formatCurrency(item.price * item.quantity)}</p>
                <button onClick={() => removeFromCart(item.id)} className="remove-item-button">
                    Remover
                </button>
            </div>
        </div>
    );
};


/**
 * @name Cart
 * @description Página de visualização e gerenciamento do carrinho de compras.
 */
function Cart() {
    // 1. Consome o estado e as funções do carrinho
    const { cartItems, clearCart } = useCart();

    // 2. Calcula o subtotal e o total do carrinho
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Condição para carrinho vazio
    if (cartItems.length === 0) {
        return (
            <>
                <Header />
                <main className="cart-container-empty">
                    <h1>Seu Carrinho está Vazio! 😢</h1>
                    <p>Parece que você ainda não adicionou nenhum item.</p>
                    <Link to="/produtos" className="back-to-shop-button">
                        Voltar para a Loja
                    </Link>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="cart-container">
                <div className="cart-content">
                    <h1>Seu Carrinho de Compras ({cartItems.length} {cartItems.length > 1 ? 'itens' : 'item'})</h1>

                    <div className="cart-items-list">
                        {cartItems.map(item => (
                            <CartItem key={item.id} item={item} />
                        ))}
                    </div>

                    <button onClick={clearCart} className="clear-cart-button">
                        Esvaziar Carrinho
                    </button>
                </div>
                
                {/* Resumo do Pedido */}
                <aside className="cart-summary">
                    <h2>Resumo do Pedido</h2>
                    <div className="summary-line">
                        <span>Subtotal:</span>
                        <span>{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="summary-line">
                        <span>Frete:</span>
                        <span>{formatCurrency(25.00)}</span> {/* Valor mockado */}
                    </div>
                    <div className="summary-line total-line">
                        <span>Total:</span>
                        <span>{formatCurrency(subtotal + 25.00)}</span>
                    </div>
                    
                    <Link to="/checkout" className="proceed-to-checkout-button">
                        Finalizar Compra
                    </Link>
                </aside>
            </main>
            <Footer />
        </>
    );
}

export default Cart;
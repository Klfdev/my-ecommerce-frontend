// src/context/CartContext.jsx

import React, { createContext, useState, useContext } from 'react';

// 1. Criação do Contexto
export const CartContext = createContext();

// 2. Criação do Provider (Onde a lógica do estado reside)
export const CartProvider = ({ children }) => {
    // O estado armazena itens no formato: [{ id: 'p1', name: '...', price: 100, quantity: 2 }]
    const [cartItems, setCartItems] = useState([]);

    // --- FUNÇÕES DE MANIPULAÇÃO DO CARRINHO ---

    /**
     * Adiciona um item ao carrinho ou aumenta sua quantidade.
     * @param {Object} product - O objeto do produto a ser adicionado.
     */
    const addToCart = (product) => {
        setCartItems(prevItems => {
            const itemExists = prevItems.find(item => item.id === product.id);

            if (itemExists) {
                // Se o item já existe, aumenta apenas a quantidade
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // Se o item é novo, adiciona-o com quantity: 1
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };

    /**
     * Remove completamente um item do carrinho.
     * @param {string} productId - O ID do produto a ser removido.
     */
    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    /**
     * Limpa todo o carrinho.
     */
    const clearCart = () => {
        setCartItems([]);
    };

    /**
     * Atualiza a quantidade de um item (usado na página do Carrinho).
     */
    const updateQuantity = (productId, newQuantity) => {
        setCartItems(prevItems => {
            if (newQuantity <= 0) {
                // Remove se a quantidade for 0 ou menos
                return prevItems.filter(item => item.id !== productId);
            }
            // Atualiza a quantidade
            return prevItems.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            );
        });
    };

    // 3. O valor que será fornecido a todos os componentes
    const contextValue = {
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
        cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};

// 4. Hook customizado para usar o carrinho facilmente
export const useCart = () => {
    return useContext(CartContext);
};
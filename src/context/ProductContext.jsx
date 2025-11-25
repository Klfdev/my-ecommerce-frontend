// src/context/ProductContext.jsx

import React, { createContext, useState, useContext, useEffect } from 'react';

// MOCK CATALOG COMPLETO (Centralizado aqui)
const initialMockProducts = [
    // Seus mocks precisam ter imageUrls para o card funcionar
    { id: 'p1', name: 'Notebook Ultrafino X1', price: 6599.90, imageUrls: ['https://via.placeholder.com/300x200?text=Notebook'], description: 'Descrição...', stock: 15, createdAt: new Date().getTime() },
    { id: 'p2', name: 'Fone Bluetooth Bass Pro', price: 349.99, imageUrls: ['https://via.placeholder.com/300x200?text=Fone'], description: 'Descrição...', stock: 50, createdAt: new Date().getTime() },
    // ... adicione mais produtos aqui
];

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulação de carregamento inicial
    useEffect(() => {
        // Em produção, a chamada fetch(API_URL) seria aqui
        setProducts(initialMockProducts);
        setLoading(false);
    }, []);

    // Função para atualizar um produto (usado pelo modal de edição)
    const updateProductInCatalog = (updatedProduct) => {
        setProducts(prevProducts => prevProducts.map(p =>
            p.id === updatedProduct.id ? updatedProduct : p
        ));
    };
    
    // Função para deletar um produto
    const deleteProductFromCatalog = (productId) => {
        setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    };
    
    // Função para buscar um produto por ID (usado no ProductDetail)
    const getProductById = (id) => products.find(p => p.id === id);


    const contextValue = {
        products,
        loading,
        updateProductInCatalog,
        deleteProductFromCatalog,
        getProductById,
    };

    return (
        <ProductContext.Provider value={contextValue}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    return useContext(ProductContext);
};
// src/components/product/ProductCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; 

/**
 * @name ProductCard
 * @description Componente reutilizável para exibir um resumo de um único produto.
 */
function ProductCard({ product }) {
    
    const { addToCart } = useCart(); 

    if (!product) {
        return <div className="product-card-error">Produto indisponível.</div>;
    }
    
    // 🌟 CORREÇÃO DE IMAGEM 🌟
    // Pega a primeira URL do array imageUrls. Se o array não existir ou estiver vazio, usa um placeholder.
    const imageUrl = (product.imageUrls && product.imageUrls.length > 0)
        ? product.imageUrls[0] 
        : 'https://via.placeholder.com/300x200?text=Produto'; // URL de fallback
    
    // Função simples para formatar o preço como moeda
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    };
    
    // Handler para adicionar item ao carrinho
    const handleQuickAdd = (e) => {
        e.preventDefault(); 
        addToCart(product);
        alert(`"${product.name}" adicionado rapidamente ao carrinho!`);
    };


    return (
        // O card inteiro é um link para a página de detalhes
        <div className="product-card">
            <Link to={`/produto/${product.id}`} className="card-link">
                
                {/* Imagem do Produto */}
                <div className="card-image-container">
                    <img 
                        src={imageUrl} // <-- AGORA USANDO O ARRAY CORRETO
                        alt={product.name}
                        className="product-image"
                        loading="lazy" 
                    />
                </div>
                
                {/* Detalhes do Produto */}
                <div className="card-body">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">
                        {formatCurrency(product.price)}
                    </p>
                </div>
            </Link>

            {/* Ação de compra rápida (separada do link de detalhes) */}
            <div className="card-actions">
                <button 
                    className="add-to-cart-button"
                    onClick={handleQuickAdd} // Chama a função que adiciona o item
                >
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
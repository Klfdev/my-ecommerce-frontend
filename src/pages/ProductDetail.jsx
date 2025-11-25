// src/pages/ProductDetail.jsx

import React, { useState, useEffect } from 'react'; // Hooks essenciais
import { useParams, Link } from 'react-router-dom'; // useParams para ID, Link para navegação
import { useCart } from '../context/CartContext'; // Hook customizado do carrinho
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import '../assets/styles/ProductDetail.css'; // Importa o CSS da página

// --- MOCK DATA (Catálogo Completo para Busca) ---
const mockCatalog = [
    { 
        id: 'p1', 
        name: 'Notebook Ultrafino X1', 
        price: 6599.90, 
        description: 'Potência e portabilidade em um design elegante. Ideal para profissionais e estudantes. Processador Intel Core i7 de última geração e 16GB de RAM.', 
        stock: 15,
        details: ['Tela OLED', 'Bateria de Longa Duração', 'Design em Alumínio'],
        reviews: 4.8 
    },
    { id: 'p2', name: 'Fone Bluetooth Bass Pro', price: 349.99, description: 'Graves profundos e cancelamento de ruído ativo.', stock: 50, details: ['Até 30h de bateria', 'USB-C'], reviews: 4.5 },
    { id: 'p3', name: 'Mouse Gamer RGB', price: 189.50, description: 'Mouse com sensor óptico de alta precisão (16000 DPI).', stock: 120, details: ['16000 DPI', 'Ergonômico'], reviews: 4.9 },
];
// ------------------------------------------------

// Formatação de moeda
const formatCurrency = (value) => {
    if (value === undefined) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};


/**
 * @name ProductDetail
 * @description Página que exibe todos os detalhes de um produto específico.
 * Usa o ID da URL para carregar os dados.
 */
function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    // Efeito para buscar o produto com base no ID da URL
    useEffect(() => {
        setLoading(true);
        
        // Simula a busca no catálogo
        const foundProduct = mockCatalog.find(p => p.id === id);

        setTimeout(() => { // Simula o delay da rede
            setProduct(foundProduct);
            setLoading(false);
        }, 800);
        
    }, [id]);
    
    // Função acionada ao clicar em "Adicionar ao Carrinho"
    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            alert(`"${product.name}" adicionado ao carrinho!`);
        }
    };


    if (loading) {
        return <div style={{ textAlign: 'center', padding: '100px' }}><Header />Carregando detalhes do produto...</div>;
    }

    if (!product) {
        return <div style={{ textAlign: 'center', padding: '100px' }}><Header /><h1>Produto Não Encontrado!</h1></div>;
    }

    return (
        <div className="product-detail-page">
            <Header />
            
            <main className="detail-container">
                <div className="product-details-grid">
                    
                    {/* Coluna 1: Imagem e Galeria */}
                    <section className="image-gallery">
                        <img 
                            src={`https://via.placeholder.com/600x400?text=${product.name}`} 
                            alt={product.name}
                            className="main-product-image"
                        />
                    </section>

                    {/* Coluna 2: Informações e Ação de Compra */}
                    <section className="info-and-actions">
                        <h1 className="product-title">{product.name}</h1>
                        
                        <p className="product-price-detail">{formatCurrency(product.price)}</p>
                        
                        <div className="product-description">
                            <h3>Descrição</h3>
                            <p>{product.description}</p>
                            <ul>
                                {product.details.map((detail, index) => <li key={index}>{detail}</li>)}
                            </ul>
                        </div>
                        
                        <div className="stock-info">
                            Estoque: <span style={{ color: product.stock > 0 ? 'green' : 'red' }}>
                                {product.stock > 0 ? `${product.stock} em estoque` : 'Esgotado'}
                            </span>
                        </div>

                        <button 
                            className="add-to-cart-button-large" 
                            disabled={product.stock === 0}
                            onClick={handleAddToCart} // <-- AÇÃO AQUI
                        >
                            {product.stock > 0 ? 'Adicionar ao Carrinho' : 'Item Indisponível'}
                        </button>
                    </section>
                </div> 
                
                {/* Outras Seções: Avaliações, Produtos Relacionados */}
                <section className="reviews-section">
                    <h2>Avaliações ({product.reviews} estrelas)</h2>
                    {/* Componente de avaliações viria aqui */}
                </section>
                
            </main> 

            <Footer />
        </div>
    );
}

export default ProductDetail;
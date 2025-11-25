// src/pages/Home.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Importa Link para a navegação interna
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import ProductCard from '../components/product/ProductCard'; 
// Importar o CSS para a Home (necessário para o novo design)
import '../assets/styles/Home.css'; 

// Dados simulados para produtos em destaque
const mockFeaturedProducts = [
    { id: 'p1', name: 'Notebook Ultrafino X1', price: 6599.90, imageUrl: '' },
    { id: 'p2', name: 'Fone Bluetooth Bass Pro', price: 349.99, imageUrl: '' },
    { id: 'p3', name: 'Monitor LED 27 polegadas', price: 1299.00, imageUrl: '' },
];


/**
 * @name Home
 * @description Página principal e vitrine da loja.
 * Usa classes CSS externas para o layout profissional e vibrante.
 */
function Home() {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulação de carregamento dos dados
    useEffect(() => {
        setTimeout(() => {
            setFeaturedProducts(mockFeaturedProducts);
            setLoading(false);
        }, 500); 
    }, []);


    return (
        <div className="home-page-container">
            <Header /> 
            
            <main className="container home-main-content">
                
                {/* 1. HERO SECTION (Banner Principal com background-image no CSS) */}
                <section className="hero-section">
                    <div className="hero-content">
                        <h1 className="hero-title">As Melhores Ofertas Estão Aqui!</h1>
                        <p className="hero-subtitle">Tecnologia e inovação com até 40% de desconto. Aproveite!</p>
                        {/* Usa Link para navegação interna, aplicando a classe CSS */}
                        <Link to="/produtos" className="hero-cta-button">Ver Todos os Produtos</Link> 
                    </div>
                </section>

                {/* 2. Seção de Produtos em Destaque */}
                <section className="featured-section">
                    <h2 className="section-title">🔥 Nossos Destaques da Semana</h2>
                    
                    {loading ? (
                        <p style={{ textAlign: 'center' }}>Carregando destaques...</p>
                    ) : (
                        // A classe product-highlights-grid será definida no Home.css
                        <div className="product-highlights-grid"> 
                            {featuredProducts.map(product => (
                                <ProductCard 
                                    key={product.id} 
                                    product={product} 
                                />
                            ))}
                        </div>
                    )}
                </section>
                
                
<section className="category-offers-section">
    <h2 className="section-title">✨ Ofertas por Categoria</h2>
    <div className="category-grid">
        {/* Usaremos Links com a classe category-card */}
        <Link to="/produtos?categoria=eletronicos" className="category-card" style={{ backgroundImage: 'url("https://via.placeholder.com/400x250/222222/FFFFFF?text=Eletr%C3%B4nicos")' }}>
            <h3>Eletrônicos</h3>
        </Link>
        <Link to="/produtos?categoria=roupas" className="category-card" style={{ backgroundImage: 'url("https://via.placeholder.com/400x250/111111/FFFFFF?text=Roupas")' }}>
            <h3>Roupas</h3>
        </Link>
        <Link to="/produtos?categoria=acessorios" className="category-card" style={{ backgroundImage: 'url("https://via.placeholder.com/400x250/333333/FFFFFF?text=Acess%C3%B3rios")' }}>
            <h3>Acessórios</h3>
        </Link>
        <Link to="/produtos?categoria=casa" className="category-card" style={{ backgroundImage: 'url("https://via.placeholder.com/400x250/F7F7F7/222222?text=Casa")' }}>
            <h3>Casa</h3>
        </Link>
    </div>
</section>


            </main>

            <Footer />
        </div>
    );
}

export default Home;
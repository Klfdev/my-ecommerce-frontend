import React, { useState, useEffect } from 'react';

// =======================================================================
// IMPORTAÇÕES DOS COMPONENTES REAIS
// =======================================================================
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import ProductCard from '../components/product/ProductCard'; 
import { useProducts } from '../context/ProductContext'; // <-- NOVO: Contexto Global de Produtos
import '../assets/styles/ProductList.css'; 


function ProductList() {
    // Lista original de produtos é obtida do contexto
    const { products, loading: loadingProducts } = useProducts(); 

    // Lista de produtos que será exibida após a aplicação de filtros e ordenação
    const [filteredProducts, setFilteredProducts] = useState([]); 
    
    // Estados para os Filtros
    const [filterPrice, setFilterPrice] = useState(''); 
    const [filterSort, setFilterSort] = useState('dateDesc'); 
    const [searchTerm, setSearchTerm] = useState(''); 


    // Hook que é executado sempre que os estados dos filtros OU a lista 'products' muda
    useEffect(() => {
        // Se a lista de produtos estiver carregando, não faz nada
        if (loadingProducts) return;
        
        let currentProducts = [...products];

        // 1. FILTRO DE TEXTO (Nome)
        if (searchTerm) {
            const lowerCaseSearch = searchTerm.toLowerCase();
            currentProducts = currentProducts.filter(p =>
                p.name.toLowerCase().includes(lowerCaseSearch) ||
                (p.description && p.description.toLowerCase().includes(lowerCaseSearch))
            );
        }

        // 2. FILTRO DE PREÇO (Mínimo)
        const minPrice = Number(filterPrice);
        if (minPrice > 0) {
            currentProducts = currentProducts.filter(p => p.price >= minPrice);
        }

        // 3. ORDENAÇÃO (Preço e Data)
        switch (filterSort) {
            case 'priceAsc': // Menor Preço
                currentProducts.sort((a, b) => a.price - b.price);
                break;
            case 'priceDesc': // Maior Preço
                currentProducts.sort((a, b) => b.price - a.price);
                break;
            case 'dateAsc': // Mais Antigos
                currentProducts.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
                break;
            case 'dateDesc': // Mais Recentes (Default)
            default:
                currentProducts.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                break;
        }

        // Atualiza a lista exibida
        setFilteredProducts(currentProducts);
    }, [filterPrice, filterSort, searchTerm, products, loadingProducts]); // <-- Dependências do Contexto

    
    if (loadingProducts) {
        return <p style={{ textAlign: 'center', padding: '100px' }}>Carregando Catálogo...</p>;
    }


    return (
        <div className="product-list-page">
            <Header /> 
            
            <main className="container product-list-main">
                
                {/* BARRA LATERAL DE FILTROS */}
                <aside className="filters-sidebar">
                    <h2>Filtros</h2>
                    
                    {/* Pesquisa por Texto */}
                    <div className="filter-group">
                        <label htmlFor="search-term">Buscar por Nome/Descrição:</label>
                        <input 
                            id="search-term"
                            type="text" 
                            placeholder="Ex: Tênis"
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            className="filter-input"
                        />
                    </div>

                    {/* Filtro de Preço Mínimo */}
                    <div className="filter-group">
                        <label htmlFor="min-price">Preço Mínimo (R$):</label>
                        <input 
                            id="min-price"
                            type="number" 
                            placeholder="0.00"
                            value={filterPrice} 
                            onChange={(e) => setFilterPrice(e.target.value)} 
                            min="0"
                            className="filter-input"
                        />
                    </div>
                    
                    {/* Ordenação */}
                    <div className="filter-group">
                        <label htmlFor="sort-by">Ordenar Por:</label>
                        <select 
                            id="sort-by"
                            value={filterSort} 
                            onChange={(e) => setFilterSort(e.target.value)}
                            className="filter-select"
                        >
                            <option value="dateDesc">Mais Recentes</option>
                            <option value="dateAsc">Mais Antigos</option>
                            <option value="priceAsc">Menor Preço</option>
                            <option value="priceDesc">Maior Preço</option>
                        </select>
                    </div>
                </aside>
                
                {/* GRID DE PRODUTOS */}
                <section className="product-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} /> 
                        ))
                    ) : (
                        <p className="no-results-message">Nenhum produto encontrado com os filtros aplicados.</p>
                    )}
                </section>

            </main>
            
            <Footer />
        </div>
    );
}

export default ProductList;
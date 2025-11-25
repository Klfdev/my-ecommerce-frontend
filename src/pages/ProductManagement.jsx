// src/pages/ProductManagement.jsx

import React, { useState } from 'react'; // Não precisamos mais de useEffect para buscar produtos aqui
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import EditProductModal from '../components/product/EditProductModal'; 
import { useProducts } from '../context/ProductContext'; // <-- NOVO: Importação do Contexto Global

// Função de formatação (reutilizada)
const formatCurrency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

/**
 * @name ProductManagement
 * @description Página de administração para visualizar, editar e deletar produtos.
 */
function ProductManagement() {
    
    // 1. Obtendo dados e funções do Contexto Global
    const { 
        products, 
        loading: loadingProducts, // Usamos 'loadingProducts' para evitar conflito de nome
        updateProductInCatalog,  // Função para salvar no estado global
        deleteProductFromCatalog // Função para deletar do estado global
    } = useProducts(); 
    
    // Estados do Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productToEdit, setProductToEdit] = useState(null); 
    const [error] = useState(''); // Mantido para consistência, mas o erro de API deve ir para o Contexto


    // Removemos o useEffect de busca, pois o ProductContext já faz a busca inicial.


    // 2. FUNÇÃO DE EDIÇÃO (Abre o modal e define o produto)
    const handleEdit = (product) => {
        setProductToEdit(product);
        setIsModalOpen(true);
    };
    
    // 3. FUNÇÃO DE SALVAMENTO (ATUALIZA O CONTEXTO GLOBAL)
    const handleSave = (updatedProduct) => {
        // AQUI ESTÁ A CORREÇÃO: Chama a função do ProductContext para atualizar o catálogo inteiro.
        updateProductInCatalog(updatedProduct); 

        // Em um projeto real, esta função (updateProductInCatalog) também faria a chamada PATCH/PUT na API.
        
        // Não é mais necessário fechar o modal aqui, pois o EditProductModal já faz isso em onSave (no código corrigido).
        console.log("Produto atualizado no catálogo global:", updatedProduct);
    };

    // 4. FUNÇÃO DE DELETAR (Simulação e Contexto)
    const handleDelete = (id) => {
        if (window.confirm(`Tem certeza que deseja deletar o produto ${id}?`)) {
            // Chama a função do contexto para remover do estado GLOBAL
            deleteProductFromCatalog(id); 
            console.log(`Produto ${id} deletado (global).`);
        }
    };

    // Mapeamos para garantir que todos os produtos tenham 'id' como chave (idealmente, use apenas 'id' no backend)
    const productsToDisplay = products.map(p => ({ ...p, id: p.id || p._id }));

    return (
        <div className="product-management-page">
            <Header />
            
            <main className="container py-5 admin-main">
                <div className="admin-header-controls">
                    <h1>Gestão de Produtos</h1>
                    <a href="/admin/add-product" className="btn-add-new">➕ Adicionar Novo</a>
                </div>

                {loadingProducts && <p>Carregando produtos do catálogo...</p>}
                {error && <p className="error-message">{error}</p>}

                {/* Tabela de Visualização agora usa a lista 'productsToDisplay' do Contexto */}
                {!loadingProducts && productsToDisplay.length > 0 ? (
                    <table className="products-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nome</th>
                                <th>Preço</th>
                                <th>Estoque</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productsToDisplay.map(product => (
                                <tr key={product.id}>
                                    <td>{String(product.id).slice(0, 4)}...</td>
                                    <td>{product.name}</td>
                                    <td>{formatCurrency(product.price)}</td>
                                    <td>{product.stock}</td>
                                    <td>
                                        <button onClick={() => handleEdit(product)} className="btn-edit">Editar</button>
                                        <button onClick={() => handleDelete(product.id)} className="btn-delete">Deletar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    !loadingProducts && <p>Nenhum produto encontrado.</p>
                )}
            </main>

            <Footer />
            
            {/* COMPONENTE MODAL */}
            {isModalOpen && (
                <EditProductModal 
                    product={productToEdit}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave} // <-- Chama a função corrigida
                />
            )}
        </div>
    );
}

export default ProductManagement;
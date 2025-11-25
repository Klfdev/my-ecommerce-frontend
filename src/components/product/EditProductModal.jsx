// src/components/product/EditProductModal.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Necessário para o escopo do Router

/**
 * @name EditProductModal
 * @description Modal de formulário para edição de produtos existentes, incluindo URLs de imagem.
 * @param {object} props.product - Dados do produto a ser editado.
 * @param {function} props.onClose - Função para fechar o modal.
 * @param {function} props.onSave - Função para salvar as alterações (simulação de API).
 */
function EditProductModal({ product, onClose, onSave }) {
    
    // 1. Estados (Corrigido o 'no-undef')
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedFiles, setSelectedFiles] = useState([]); // Para upload de arquivos (simulado)

    // 2. Sincroniza os dados do produto com o estado do formulário (executa na abertura)
    useEffect(() => {
        if (product) {
            setFormData({
                ...product,
                // Converte o array de URLs em uma string separada por vírgulas para o textarea
                imageUrls: product.imageUrls ? product.imageUrls.join(', ') : '' 
            });
        }
    }, [product]);

    if (!product) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            // Converte preço e estoque para Number
            [name]: name === 'price' || name === 'stock' ? Number(value) : value,
        }));
    };

    const handleFileChange = (e) => {
        // Armazena a lista de arquivos selecionados (para futuro upload)
        setSelectedFiles(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // 1. Prepara os dados para o salvamento (Converte STRING de URLs de volta para ARRAY)
        const dataToSave = {
            ...formData,
            imageUrls: formData.imageUrls.split(',')
                .map(url => url.trim())
                .filter(url => url.length > 0)
        };
        
        // Simulação de que selectedFiles seriam enviados ao backend aqui (Multer)
        if (selectedFiles.length > 0) {
            console.log(`Simulação: ${selectedFiles.length} arquivo(s) selecionado(s) para upload. Ignorando arquivos e salvando apenas URLs existentes.`);
        }

        try {
            // Simulação de chamada de API de edição
            await new Promise(resolve => setTimeout(resolve, 800));
            
            onSave(dataToSave);
            onClose(); 
            
        } catch (apiError) {
            setError('Falha ao salvar a edição. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Editar: {product.name}</h2>
                    <button onClick={onClose} className="btn-close-modal">✕</button>
                </div>
                
                {error && <p className="error-message">{error}</p>}

                <form onSubmit={handleSubmit} className="edit-product-form">
                    
                    {/* Campo Nome */}
                    <div className="form-group">
                        <label>Nome:</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    
                    {/* CAMPO DE EDIÇÃO DE IMAGENS SALVAS */}
                    <div className="form-group">
                        <label>URLs Existentes (Separar por vírgula):</label>
                        <textarea 
                            name="imageUrls" 
                            value={formData.imageUrls || ''} 
                            onChange={handleChange} 
                            rows="3" 
                        />
                        <small>Edite as URLs já salvas no banco de dados.</small>
                    </div>
                    
                    {/* CAMPO DE UPLOAD DE ARQUIVO (Front-end pronto para Multer) */}
                    <div className="form-group">
                        <label>Ou Escolher Imagem(ns) do Computador:</label>
                        <input 
                            type="file" 
                            multiple 
                            onChange={handleFileChange} 
                            accept="image/*" 
                        />
                        {selectedFiles.length > 0 && (
                            <small style={{color: 'green'}}>({selectedFiles.length} arquivo(s) selecionado(s))</small>
                        )}
                    </div>
                    
                    {/* Campo Preço */}
                    <div className="form-group">
                        <label>Preço (R$):</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} min="0" required />
                    </div>
                    
                    {/* Campo Estoque */}
                    <div className="form-group">
                        <label>Estoque:</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" required />
                    </div>
                    
                    {/* Campo Descrição */}
                    <div className="form-group">
                        <label>Descrição:</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} required />
                    </div>
                    
                    <button type="submit" disabled={loading} className="btn-save-changes">
                        {loading ? 'Salvando...' : 'Salvar Alterações'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default EditProductModal;
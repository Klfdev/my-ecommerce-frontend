// src/components/product/ProductForm.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Hook para redirecionamento após sucesso

// Dados para a chamada à API
const API_URL = 'http://localhost:3000/api/products'; 

function ProductForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        imageUrls: '' // Campo para URLs das imagens, separadas por vírgula
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        // Prepara os dados para envio (converte strings para números e array de imagens)
        const dataToSend = {
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
            imageUrls: formData.imageUrls.split(',').map(url => url.trim()).filter(url => url.length > 0)
        };

        try {
            // Chamada real para o Backend (Node.js/Express)
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 'Authorization': 'Bearer <token>' // Autenticação seria necessária aqui
                },
                body: JSON.stringify(dataToSend),
            });

            if (!response.ok) {
                // Lança um erro se a resposta HTTP não for 2xx
                const errorData = await response.json();
                throw new Error(errorData.message || 'Falha ao salvar o produto no servidor.');
            }

            const newProduct = await response.json();
            
            setMessage(`Produto "${newProduct.name}" (ID: ${newProduct._id}) adicionado com sucesso!`);
            
            // Limpa o formulário e redireciona (opcional)
            setFormData({ name: '', description: '', price: '', stock: '', imageUrls: '' });
            
            // Redireciona para a lista de produtos após 2 segundos
            setTimeout(() => navigate('/produtos'), 2000); 

        } catch (apiError) {
            console.error('Erro de Envio:', apiError);
            setError(`Erro: ${apiError.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-admin-form-container">
            <h2>Adicionar Novo Produto</h2>
            
            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="admin-form">
                
                {['name', 'description', 'price', 'stock', 'imageUrls'].map((field) => (
                    <div className="form-group" key={field}>
                        <label htmlFor={field}>
                            {field.charAt(0).toUpperCase() + field.slice(1)}:
                        </label>
                        {field === 'description' ? (
                            <textarea id={field} name={field} value={formData[field]} onChange={handleChange} required />
                        ) : field === 'price' || field === 'stock' ? (
                            <input id={field} type="number" name={field} value={formData[field]} onChange={handleChange} min="0" required />
                        ) : (
                            <input id={field} type="text" name={field} value={formData[field]} onChange={handleChange} required />
                        )}
                        {field === 'imageUrls' && <small>Separe múltiplas URLs por vírgula.</small>}
                    </div>
                ))}

                <button type="submit" disabled={loading} className="submit-button large-button">
                    {loading ? 'Salvando no Banco de Dados...' : 'Salvar Produto'}
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
// src/pages/ProductAdmin.jsx

import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import ProductForm from '../components/product/ProductForm'; // Importa o formulário

function ProductAdmin() {
    return (
        <div className="admin-page">
            <Header />
            
            <main className="container py-5 admin-main">
                <ProductForm />
            </main>

            <Footer />
        </div>
    );
}

export default ProductAdmin;
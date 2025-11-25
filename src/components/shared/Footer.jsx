// src/components/shared/Footer.jsx
import React from 'react';

function Footer() {
    return (
        <footer style={{ 
            padding: '20px', 
            textAlign: 'center', 
            backgroundColor: '#333', 
            color: 'white', 
            marginTop: 'auto' 
        }}>
            &copy; {new Date().getFullYear()} Snopdev Store. Todos os direitos reservados.
        </footer>
    );
}

export default Footer;
import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';

/**
 * @name UserProfile
 * @description Página de Perfil do Usuário (Minha Conta) para visualizar dados e pedidos.
 */
function UserProfile() {
    // ESTES DADOS VIRIAM DO CONTEXTO DE AUTENTICAÇÃO APÓS O LOGIN
    const user = {
        name: 'Usuário Snop Dev',
        email: 'usuario@exemplo.com',
        role: 'user',
        memberSince: '2024-01-15'
    };

    return (
        <div className="user-profile-page">
            <Header />
            
            <main className="container py-5 profile-main">
                <h1 className="profile-title">Minha Conta 👋</h1>
                <p className="profile-subtitle">Bem-vindo(a), {user.name}. Aqui você pode gerenciar suas informações e pedidos.</p>

                <div className="profile-grid">
                    {/* Coluna de Detalhes do Usuário */}
                    <div className="profile-details">
                        <h2>Detalhes da Conta</h2>
                        <p><strong>Nome:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Membro Desde:</strong> {user.memberSince}</p>

                        <button className="btn-edit-details">Editar Detalhes</button>
                    </div>

                    {/* Coluna de Histórico de Pedidos */}
                    <div className="order-history">
                        <h2>Histórico de Pedidos</h2>
                        
                        {/* Mock de lista de pedidos */}
                        <div className="order-item">
                            <p><strong>Pedido #2025001</strong></p>
                            <p>Data: 20/05/2025 | Total: R$ 450,00</p>
                            <span className="order-status-completed">Entregue</span>
                            <a href="/pedidos/2025001" className="order-link">Ver Detalhes</a>
                        </div>
                        <div className="order-item">
                            <p><strong>Pedido #2025002</strong></p>
                            <p>Data: 10/06/2025 | Total: R$ 1.200,00</p>
                            <span className="order-status-processing">Em Processamento</span>
                            <a href="/pedidos/2025002" className="order-link">Ver Detalhes</a>
                        </div>

                        {/* Remova a mensagem abaixo após implementar a lógica real */}
                        <p className="no-orders-msg">Você ainda não fez nenhum pedido.</p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default UserProfile;
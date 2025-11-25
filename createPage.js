// createPage.js
// Script para gerar automaticamente um novo componente de Página React.

const fs = require('fs');
const path = require('path');

// 1. Configuração de Diretórios
// O script assume que as páginas estarão em 'src/pages'
const PAGES_DIR = path.resolve(__dirname, 'src', 'pages');

// 2. Coleta o Nome do Componente
// O nome do componente é o terceiro argumento passado via terminal (node createPage.js NomeComponente)
const componentName = process.argv[2];

// Verifica se o nome do componente foi fornecido
if (!componentName) {
    console.error('❌ Erro: Por favor, forneça o nome do componente da página.');
    console.log('Exemplo de uso: node createPage.js NovoProduto');
    // Encerra o script com erro
    process.exit(1); 
}

// 3. Define o Conteúdo do Arquivo (Template JSX)
// Uso de Crase (Template Literals) para multilinhas e interpolação.
const componentTemplate = 
`// ${componentName}.jsx
// Componente da página de ${componentName} para a Loja Virtual

import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';

/**
 * @name ${componentName}
 * @description Página completa de ${componentName}.
 * Contém a estrutura básica de uma página (Header, Conteúdo Principal, Footer).
 */
function ${componentName}() {
    return (
        <div className="${componentName.toLowerCase()}-page">
            <Header />
            
            <main className="container py-5">
                <h1>Página de ${componentName}</h1>
                <p>O conteúdo específico de ${componentName} virá aqui.</p>
                {/* TODO: Adicione a lógica e os componentes 
                  específicos desta página (ex: Formulários, Listas, Detalhes).
                */}
            </main>

            <Footer />
        </div>
    );
}

export default ${componentName};
`;

// 4. Cria o Diretório se não existir
if (!fs.existsSync(PAGES_DIR)) {
    console.log(`Criando diretório: ${PAGES_DIR}`);
    fs.mkdirSync(PAGES_DIR, { recursive: true });
}

// 5. Cria o Arquivo
const filePath = path.join(PAGES_DIR, `${componentName}.jsx`);

try {
    // Escreve o template no caminho especificado
    fs.writeFileSync(filePath, componentTemplate, 'utf8');
    
    console.log(`\n🎉 Sucesso! Página criada em:`);
    console.log(`   ${filePath}`);
    console.log(`\nLembre-se de adicionar a rota em 'src/App.jsx'!`);
    
} catch (error) {
    console.error(`\n❌ Falha ao criar o arquivo ${componentName}.jsx:`, error.message);
    process.exit(1);
}
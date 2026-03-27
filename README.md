# Sistema de Gerenciamento de Estoque (API REST)

Um sistema completo (Full-Stack) para gerenciamento de estoque, desenvolvido para aplicar conceitos de ponta a ponta: desde a persistência de dados no banco até a interface do usuário no navegador.

## 🚀 Tecnologias Utilizadas

**Back-end:**
* Java 17+
* Spring Boot (Web, Data JPA)
* Maven

**Banco de Dados:**
* MySQL

**Front-end:**
* HTML5 / CSS3 (Bootstrap)
* JavaScript (Fetch API para consumo da API REST)

## ⚙️ Funcionalidades (CRUD Completo)

* **Create:** Cadastro de novas peças no estoque.
* **Read:** Listagem de todos os produtos cadastrados em tempo real.
* **Update:** Edição de dados (nome, quantidade e preço) de peças existentes.
* **Delete:** Remoção de itens do banco de dados.

## 🛠️ Como executar o projeto

1. Clone este repositório: `git clone https://github.com/HyperGCR/estoque-api.git`
2. Configure o banco de dados MySQL:
   * Crie um schema chamado `sistema_estoque`.
   * Atualize as credenciais (`username` e `password`) no arquivo `src/main/resources/application.properties`.
3. Inicie a aplicação Spring Boot pela sua IDE ou via terminal com Maven.
4. Abra o arquivo `index.html` da pasta do front-end no seu navegador.
# 💧 EcoWater AI

Bem-vindo ao **EcoWater AI**! Este é um projeto simples e poderoso que utiliza inteligência artificial para analisar contas de água e sugerir dicas personalizadas de economia.

## 🚀 Tecnologias Utilizadas

*   **Backend**: Node.js com Express
*   **IA**: Google Gemini 2.0 Flash (via `@google/generative-ai`)
*   **Frontend**: HTML5, CSS3 (Glassmorphism), JavaScript (Vanilla)
*   **Upload**: Multer

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:
*   [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
*   Uma chave de API do Google Gemini (pode ser obtida no [Google AI Studio](https://aistudio.google.com/))

## 🛠️ Como Rodar o Projeto

Siga os passos abaixo para configurar e executar a aplicação:

### 1. Instalar Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

Isso instalará todas as bibliotecas necessárias listadas no `package.json`.

### 2. Configurar Variáveis de Ambiente

1.  Localize o arquivo `.env` na raiz do projeto.
2.  Abra-o e adicione sua chave da API do Gemini:

```env
GEMINI_API_KEY=sua_chave_aqui_sem_aspas
PORT=3000
```

> **Nota**: Se o arquivo `.env` não existir, crie um novo com o conteúdo acima.

### 3. Iniciar o Servidor

No terminal, execute:

```bash
node server.js
```

Você verá a mensagem: `Servidor rodando em http://localhost:3000`

### 4. Usar a Aplicação

1.  Abra seu navegador e acesse **`http://localhost:3000`**.
2.  Arraste uma imagem de uma conta de água para a área indicada ou clique para selecionar.
3.  Clique em **"Analisar Conta"**.
4.  Aguarde alguns segundos e veja a mágica acontecer! 🪄

## 📂 Estrutura do Projeto

*   `server.js`: Código do servidor backend.
*   `public/`: Arquivos do frontend (HTML, CSS, JS).
*   `.env`: Configurações sensíveis (não compartilhe este arquivo!).

---
Desenvolvido com 💙 e IA.

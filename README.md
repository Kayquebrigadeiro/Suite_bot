# 🤖 AI Suite

Plataforma completa de ferramentas de IA com **DeepSeek API**, construída com React + FastAPI + SQLite.

Desenvolvido por **Kayque Moura Gregorio** — [LinkedIn](https://www.linkedin.com/in/kayque-gregorio-b8a1133a4/)

---

## 🚀 Ferramentas disponíveis

| Ferramenta            | Descrição                                                  |
|-----------------------|------------------------------------------------------------|
| 💬 Chat IA             | Chat com streaming e histórico persistente por sessão      |
| 🐛 Corrigir Código     | Detecta bugs e sugere correções com explicações            |
| 🔍 Code Review         | Análise de qualidade, segurança e boas práticas (nota A-F) |
| 🧪 Gerar Testes        | Gera testes unitários com pytest ou Jest automaticamente   |
| 📄 Gerar README        | README.md profissional para projetos GitHub                |
| 📑 Resumir Texto/PDF   | Resume documentos em bullet points, parágrafos ou executivo|
| 📋 Analisar Currículo  | Compara currículo com vaga e pontua compatibilidade (0-100)|
| 📊 Assistente Planilha | Gera fórmulas Excel e scripts pandas em português          |
| 🕘 Histórico           | Registro de todas as consultas com filtro por ferramenta   |

---

## 🛠️ Stack

| Camada    | Tecnologia                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + Vite + React Router    |
| Backend   | FastAPI + Uvicorn                 |
| Banco     | SQLite + SQLAlchemy               |
| IA        | DeepSeek API (deepseek-chat)      |
| HTTP      | httpx (async) + SSE streaming     |

---

## ⚙️ Instalação

### Pré-requisitos
- Python 3.11+
- Node.js 18+
- Chave da API DeepSeek: https://platform.deepseek.com

---

### 1. Backend

```bash
cd backend

# Criar e ativar ambiente virtual
python -m venv venv
source venv/bin/activate      # Linux/Mac
venv\Scripts\activate         # Windows

# Instalar dependências
pip install -r requirements.txt

# Configurar chave da API
cp .env.example .env
# Edite o .env e coloque sua DEEPSEEK_API_KEY

# Rodar o servidor
uvicorn main:app --reload
```

O backend sobe em: http://localhost:8000
Documentação automática: http://localhost:8000/docs

---

### 2. Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

O frontend sobe em: http://localhost:5173

---

## 📁 Estrutura do projeto

```
ai_suite/
│
├── backend/
│   ├── main.py                  # App FastAPI + CORS + rotas
│   ├── database.py              # SQLite + SQLAlchemy + modelos
│   ├── requirements.txt
│   ├── .env.example
│   ├── routes/
│   │   ├── tools.py             # Todas as ferramentas de IA
│   │   ├── chat.py              # Chat com streaming (SSE)
│   │   └── history.py           # CRUD do histórico
│   └── services/
│       └── deepseek.py          # Cliente assíncrono da API
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx             # Entry point
        ├── App.jsx              # Rotas React
        ├── styles/
        │   └── global.css       # Design system completo
        ├── components/
        │   ├── Sidebar.jsx      # Navegação lateral
        │   └── ToolPage.jsx     # Componente reutilizável
        └── pages/
            ├── Dashboard.jsx    # Home com stats
            ├── Chat.jsx         # Chat com streaming
            ├── Tools.jsx        # Todas as ferramentas
            └── Historico.jsx    # Histórico de consultas
```

---

## 🔌 Endpoints da API

| Método | Rota                        | Descrição                    |
|--------|-----------------------------|------------------------------|
| POST   | /tools/corrigir-codigo      | Correção de bugs             |
| POST   | /tools/code-review          | Revisão de código            |
| POST   | /tools/gerar-testes         | Geração de testes            |
| POST   | /tools/gerar-readme         | Geração de README            |
| POST   | /tools/resumir-pdf          | Resumo de texto              |
| POST   | /tools/analisar-curriculo   | Análise de currículo         |
| POST   | /tools/assistente-planilha  | Assistente de planilhas      |
| POST   | /chat/stream                | Chat com SSE streaming       |
| GET    | /chat/history/{session_id}  | Histórico de uma sessão      |
| DELETE | /chat/history/{session_id}  | Limpar sessão de chat        |
| GET    | /history/                   | Listar histórico geral       |
| DELETE | /history/{id}               | Deletar entrada              |

---

## ✨ Destaques técnicos

- ✅ **Streaming real-time** no chat via Server-Sent Events (SSE)
- ✅ **Histórico persistente** no SQLite para chat e ferramentas
- ✅ **Design responsivo** com sidebar colapsável no mobile
- ✅ **Markdown rendering** nas respostas da IA
- ✅ **Proxy Vite** para zero configuração de CORS no dev
- ✅ **Async/await** em todo o backend com httpx

---

## 👨‍💻 Autor

**Kayque Moura Gregorio**
[LinkedIn](https://www.linkedin.com/in/kayque-gregorio-b8a1133a4/)

# EncurtaLink

Encurtador de URLs minimalista com foco em simplicidade e zero fricção (sem login obrigatório), evoluindo para suporte a workspace anônimo por token e painel público de analytics de cliques.

## Stack

- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-CORS e SQLite (MVP local)
- **Frontend:** React 19, Vite 8, Tailwind CSS v4 e ESLint

## Status do projeto

- [x] **v0.1 (Backend):** API de encurtamento (`POST /api/links`), validação de URL (`http`/`https`), geração segura de código Base62 (`secrets`) e redirecionamento `302` com `Cache-Control: no-store`.
- [x] **v0.1 (Frontend):** Interface minimalista para encurtar URLs, feedback de carregamento e validação, cópia rápida para a área de transferência e tratamento de falhas de conexão.
- [ ] **v0.2:** Workspace anônimo por token (com hash SHA-256) para gerenciar os próprios links.
- [ ] **v0.3:** Analytics de cliques e painel público com tema claro/escuro.

## Estrutura do projeto

```text
encurtalink/
├── backend/
│   ├── app/
│   │   ├── __init__.py   # Application Factory, SQLAlchemy e CORS
│   │   ├── models.py     # Modelo da tabela links
│   │   ├── routes.py     # Endpoints POST /api/links e GET /<short_code>
│   │   └── utils.py      # Geração Base62 e validação/normalização de URLs
│   ├── requirements.txt
│   └── run.py            # Ponto de entrada do servidor Flask
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js    # Comunicação HTTP com a API Flask
│   │   ├── App.jsx       # Interface principal
│   │   └── index.css     # Configuração do Tailwind CSS v4
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Como rodar localmente

No Windows (CMD), abra **dois terminais** a partir da raiz do repositório — um para a API e outro para o frontend.

### 1. Backend (porta 5000)

```cmd
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

A API sobe em `http://127.0.0.1:5000`. *(Se o auto-reloader do Werkzeug engasgar no Windows, rode `flask --app run run --port 5000 --debug --no-reload`.)*

### 2. Frontend (porta 5173)

```cmd
cd frontend
npm install
npm run dev
```

A interface sobe em `http://localhost:5173` (porta já liberada no CORS do backend).

> **Variável de ambiente (opcional):** para apontar o frontend para outro endereço de API, defina `VITE_API_URL` em um arquivo `frontend/.env`. Sem ela, o padrão é `http://127.0.0.1:5000`.

### Scripts úteis do frontend

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local do Vite em modo desenvolvimento. |
| `npm run lint` | Executa a verificação estática com ESLint. |
| `npm run build` | Gera o pacote de produção na pasta `dist/`. |

## Endpoints disponíveis

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/api/links` | Recebe `{ "url": "https://..." }` e cria um link curto (`201 Created`, ou `400 Bad Request` para JSON/URL inválida). |
| `GET` | `/<short_code>` | Redireciona para a URL original (`302 Found` com `Cache-Control: no-store`, ou `404 Not Found` se o código não existir). |
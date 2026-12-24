# EncurtaLink

Encurtador de URLs minimalista com foco em simplicidade e zero fricção (sem login obrigatório), evoluindo para suporte a workspace anônimo por token e painel público de analytics de cliques.

## Stack

- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-CORS e SQLite (MVP local)
- **Frontend (em desenvolvimento):** React, Vite e Tailwind CSS

## Status do projeto

- [x] **v0.1 (Backend):** API de encurtamento (`POST /api/links`), validação de URL (`http`/`https`), geração segura de código Base62 (`secrets`) e redirecionamento `302` com `Cache-Control: no-store`.
- [ ] **v0.1 (Frontend):** Interface minimalista para encurtar e copiar links.
- [ ] **v0.2:** Workspace anônimo por token (com hash SHA-256) para gerenciar os próprios links.
- [ ] **v0.3:** Analytics de cliques e painel público com tema claro/escuro.

## Como rodar o backend localmente

No Windows (CMD), a partir da raiz do repositório:

```cmd
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python run.py
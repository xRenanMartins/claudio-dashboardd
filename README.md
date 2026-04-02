# ConstroMax (Frontend + Backend)

Projeto fullstack com **frontend React** e **backend Node.js (TypeScript) + PostgreSQL**, desenhado para produção (multi-tenant, modular, escalável e performático).

## Estrutura do repositório

- `src/`: frontend React (Vite) **(atualmente na raiz)**
- `frontend/`: pasta reservada para o frontend (ver nota abaixo)
- `backend/`: backend Node.js + TS + Fastify + Prisma + PostgreSQL

## Rodar tudo com Docker (frontend + backend + PostgreSQL)

Pré-requisito: Docker Desktop instalado.

Na raiz do projeto:

```bash
docker compose up --build
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000` (health em `GET /health`)
- Postgres: `localhost:5432` (db `constromax`, user/pass `postgres`)

O backend executa `prisma migrate deploy` automaticamente ao iniciar (com o Postgres já saudável).

## Deploy (Vercel + Render)

### Frontend na Vercel (Vite)

- **Root Directory**: `/` (raiz do repo, onde está o Vite hoje)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

Variáveis (opcional, se você for consumir no frontend):
- **`VITE_API_URL`**: URL pública do backend no Render, ex.: `https://constromax-api.onrender.com`

O arquivo `vercel.json` já está na raiz para ajudar com SPA rewrite.

### Backend no Render (Node + Prisma + Postgres)

Opção recomendada: **Render Web Service** + **Render Postgres**.

1) Crie um **Postgres** no Render e copie a `DATABASE_URL`.
2) Crie um **Web Service** apontando para este repo com:
   - **Root Directory**: `backend`
   - **Build Command**: `npm ci && npm run db:generate && npm run build`
   - **Start Command**: `npx prisma migrate deploy && node dist/server.js`
   - **Health Check Path**: `/health`

Env vars no Render:
- **`DATABASE_URL`**: a URL do Postgres do Render
- **`JWT_SECRET`**: um segredo forte (>= 16 chars)
- **`CORS_ORIGIN`**: domínio(s) da Vercel, pode ser **lista separada por vírgula**, ex.:
  - `https://seuapp.vercel.app,https://seuapp-git-main-seuuser.vercel.app`
- **`JWT_EXPIRES_IN`**: `7d` (ou o que preferir)

O arquivo `render.yaml` foi incluído como referência/infra-as-code (opcional).

### Nota importante (separação física do frontend)

O requisito pede `frontend/` e `backend/`. O `backend/` já está pronto.

O frontend ainda está na raiz do repo. Se quiser separar “de verdade”, mova para `frontend/`:

- `src/` → `frontend/src/`
- `package.json` → `frontend/package.json`
- `vite.config.ts` → `frontend/vite.config.ts`
- `tsconfig*.json` → `frontend/tsconfig*.json`

Depois ajuste `backend/.env` (`CORS_ORIGIN`) para apontar para a URL do frontend.

## Frontend (React)

### Rodar em desenvolvimento (atual, na raiz)

```bash
npm install
npm run dev
```

### Build/test (frontend)

```bash
npm run build
npm test
```

## Backend (Node.js + TS + PostgreSQL)

### Stack

- Fastify (HTTP, performance)
- TypeScript
- PostgreSQL
- Prisma (ORM + migrations)
- Zod (validação)
- JWT (auth)
- Rate limit + Helmet + CORS
- Jest (unit tests) + exemplo de integração (opcional)

### Como rodar

1) Configure variáveis de ambiente:

Copie `backend/.env.example` para `backend/.env` e ajuste (principalmente `JWT_SECRET` e `DATABASE_URL`).

2) Instale dependências:

```bash
cd backend
npm install
```

3) Gere o client do Prisma e rode migrations:

```bash
npm run db:generate
npm run db:migrate
```

4) Suba o servidor:

```bash
npm run dev
```

Servidor padrão: `http://localhost:4000`  
Health check: `GET /health`

## Autenticação (JWT)

- `POST /auth/register`: cria `Org` + `User` + membership (admin) e devolve `token`
- `POST /auth/login`: devolve `token`
- `GET /auth/me`: requer `Authorization: Bearer <token>`

O token carrega `orgId` e o backend aplica **multi-tenancy por organização** (todas as queries escopadas por `orgId`).

## Endpoints principais (mapeados às telas)

### Clientes
- `GET /clientes` (paginação + busca `q`)
- `POST /clientes`
- `GET /clientes/:id`
- `PATCH /clientes/:id`
- `DELETE /clientes/:id`

### Obras (Lista, Dashboard, Detalhe, Vistorias, Cronograma)
- `GET /obras` (filtros `status`, `clienteId`, busca `q`, paginação)
- `POST /obras`
- `GET /obras/:id` (inclui `vistorias`, `notas`, `etapasCron`, `formasEntrada`)
- `PATCH /obras/:id`
- `DELETE /obras/:id`

### Compras (Lançamentos de compras)
- `GET /compras` (filtros `obraId`, `cat`, `pago`, busca `q`, paginação)
- `POST /compras`
- `GET /compras/:id`
- `PATCH /compras/:id`
- `DELETE /compras/:id`

### Lançamentos (Fluxo / Contas a pagar/receber)
- `GET /lancamentos` (filtros `tipo`, `status`, `obraId`, período `from/to`, busca `q`, paginação)
  - retorna também `sumValor` (totalizador para KPIs)
- `POST /lancamentos`
- `GET /lancamentos/:id`
- `PATCH /lancamentos/:id`
- `DELETE /lancamentos/:id`

## Banco de dados

- Prisma schema: `backend/prisma/schema.prisma`
- Migration inicial: `backend/prisma/migrations/20260402120000_init/migration.sql`

Inclui índices para os filtros mais comuns (`orgId`, `data`, `status`, etc.) e relacionamentos normalizados (1:N).

## Testes (backend)

```bash
cd backend
npm test
```

- Há unit tests (ex.: `AuthService`).
- Existe um exemplo de integração `*.int.test.ts`, mas **é ignorado por padrão** (para não exigir DB local/CI). Se quiser rodar, configure um Postgres de teste e habilite explicitamente.

## Decisões e trade-offs (curto)

- **Fastify** pela performance e baixo overhead.
- **Prisma** para produtividade, migrations e proteção contra SQL injection.
- **DTOs com Zod** para contratos consistentes com o frontend.
- **Multi-tenancy via `orgId` no JWT**: simples, escalável e fácil de auditar.
- **Documentos em base64 no DB**: funciona para MVP; em produção, mover para storage (S3/MinIO).

## Próximos passos recomendados (produção)

- Trocar `DocumentoCliente.base64` por storage externo + URLs assinadas.
- Redis para cache de KPIs e listagens mais acessadas.
- Observabilidade (OpenTelemetry), métricas e tracing.
- Policies por role (RBAC) por endpoint.


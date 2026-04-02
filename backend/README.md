# ConstroMax Backend (Node.js + TS + PostgreSQL)

Backend production-ready, modular e escalável, inferido a partir das telas do frontend (obras, cronograma, vistorias, fluxo/financeiro, compras, cadastros e documentos).

## Stack

- Fastify (HTTP, performance)
- TypeScript
- PostgreSQL
- Prisma (ORM + migrations)
- Zod (validação)
- JWT (auth)
- Rate limit + Helmet + CORS
- Jest (unit tests) + exemplo de integração (opcional)

## Estrutura (Clean-ish / Hexagonal)

`src/`
- `modules/<feature>/http` controllers/routes (camada HTTP)
- `modules/<feature>/services` regras de negócio
- `modules/<feature>/repositories` acesso a dados (Prisma)
- `modules/<feature>/dtos` contratos e validação (Zod)
- `plugins` infra (Prisma, auth)
- `shared` cross-cutting (erros, validação, paginação)

## Como rodar

1) Copie o `.env.example` para `.env` e ajuste.

2) Instale deps:

```bash
cd backend
npm install
```

3) Rode migrations e gere o client:

```bash
npm run db:generate
npm run db:migrate
```

4) Suba o servidor:

```bash
npm run dev
```

## Autenticação (JWT)

- `POST /auth/register` cria `Org` + `User` + membership (admin) e devolve `token`.
- `POST /auth/login` devolve `token`.
- `GET /auth/me` (Bearer token) devolve user + orgId + role.

O token carrega `orgId` e todas as queries são **multi-tenant por organização**.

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
  - devolve também `sumValor` (para KPIs/totalizadores)
- `POST /lancamentos`
- `GET /lancamentos/:id`
- `PATCH /lancamentos/:id`
- `DELETE /lancamentos/:id`

## Banco de dados

As tabelas e índices estão em `prisma/schema.prisma` e a migration inicial em:
- `prisma/migrations/20260402120000_init/migration.sql`

### Estratégias de performance
- Índices por (`orgId`, `data`, `status`, etc.) para filtros das telas.
- `findMany` com `include`/`_count` quando necessário para evitar **N+1**.
- Paginação padrão (page/pageSize).
- Rate limiting global (ajuste conforme tráfego).

## Testes

- Unit test de `AuthService` (mockando `prisma` e `jwt`).
- Um exemplo de integração existe em `*.int.test.ts` (ignorado por padrão no Jest).
  - Para rodar, remova o ignore e configure `RUN_INTEGRATION_TESTS=1` + DB de teste.

## Próximos passos (produção)

- Trocar `DocumentoCliente.base64` por armazenamento em objeto (S3/MinIO) + URL assinada.
- Adicionar cache Redis (ex.: listas muito acessadas e KPIs).
- Adicionar auditoria (createdBy/updatedBy) e soft delete onde fizer sentido.
- Observabilidade: tracing, métricas, logs estruturados.


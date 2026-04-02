# Frontend

O frontend React já existe neste repositório.

## Nota sobre estrutura

O requisito pede separar em:

- `frontend/`
- `backend/`

O `backend/` já foi implementado. Para completar a separação física do frontend, mova o projeto Vite atual (raiz do repositório) para a pasta `frontend/` mantendo:

- `frontend/src`
- `frontend/package.json`
- `frontend/vite.config.ts`
- `frontend/tsconfig*.json`

Depois, ajuste o `CORS_ORIGIN` do backend conforme a URL/porta do frontend.


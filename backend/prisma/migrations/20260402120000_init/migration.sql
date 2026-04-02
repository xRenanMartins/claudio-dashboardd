-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users & Orgs
CREATE TABLE "User" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "email" text NOT NULL UNIQUE,
  "passwordHash" text NOT NULL,
  "name" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE "Org" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "name" text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE "OrgMember" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "userId" uuid NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "role" text NOT NULL DEFAULT 'admin',
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  UNIQUE ("orgId", "userId")
);
CREATE INDEX "OrgMember_userId_idx" ON "OrgMember"("userId");

-- Core: Cliente / Obra
CREATE TABLE "Cliente" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "cpf" text,
  "tel" text,
  "email" text,
  "cidade" text,
  "uf" text,
  "obs" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "Cliente_orgId_nome_idx" ON "Cliente"("orgId", "nome");

CREATE TABLE "Obra" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "clienteId" uuid NOT NULL REFERENCES "Cliente"("id") ON DELETE RESTRICT,
  "nome" text,
  "endereco" text,
  "cidade" text,
  "uf" text,
  "valorVenda" numeric(14,2),
  "financCaixa" numeric(14,2),
  "entrada" numeric(14,2),
  "lote" numeric(14,2),
  "contratoNum" text,
  "contratoBanco" text,
  "contratoAgente" text,
  "contratoData" timestamptz,
  "dataInicio" timestamptz,
  "dataPrevFim" timestamptz,
  "status" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "Obra_orgId_status_idx" ON "Obra"("orgId", "status");
CREATE INDEX "Obra_orgId_clienteId_idx" ON "Obra"("orgId", "clienteId");

CREATE TABLE "ObraFormaEntrada" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "obraId" uuid NOT NULL REFERENCES "Obra"("id") ON DELETE CASCADE,
  "tipo" text NOT NULL,
  "valor" numeric(14,2) NOT NULL,
  "parcelas" int
);
CREATE INDEX "ObraFormaEntrada_obraId_idx" ON "ObraFormaEntrada"("obraId");

CREATE TABLE "Vistoria" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "obraId" uuid NOT NULL REFERENCES "Obra"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "pct" numeric(6,2) NOT NULL,
  "valorLib" numeric(14,2) NOT NULL,
  "dataLib" timestamptz NOT NULL,
  "recebido" boolean NOT NULL DEFAULT false
);
CREATE INDEX "Vistoria_obraId_dataLib_idx" ON "Vistoria"("obraId", "dataLib");

CREATE TABLE "NotaObra" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "obraId" uuid NOT NULL REFERENCES "Obra"("id") ON DELETE CASCADE,
  "data" timestamptz NOT NULL,
  "autor" text NOT NULL,
  "texto" text NOT NULL
);
CREATE INDEX "NotaObra_obraId_data_idx" ON "NotaObra"("obraId", "data");

CREATE TABLE "EtapaCronograma" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "obraId" uuid NOT NULL REFERENCES "Obra"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "resp" text NOT NULL,
  "pctReal" numeric(6,2) NOT NULL,
  "dtPrevIni" timestamptz NOT NULL,
  "dtPrevFim" timestamptz NOT NULL,
  "dtRealIni" timestamptz,
  "dtRealFim" timestamptz,
  "depId" uuid,
  "status" text NOT NULL,
  "obs" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "EtapaCronograma_orgId_obraId_idx" ON "EtapaCronograma"("orgId", "obraId");
CREATE INDEX "EtapaCronograma_obraId_status_idx" ON "EtapaCronograma"("obraId", "status");

-- Cadastros
CREATE TABLE "Fornecedor" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "contato" text,
  "tel" text,
  "email" text,
  "cnpj" text,
  "cat" text,
  "cidade" text,
  "uf" text,
  "obs" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "Fornecedor_orgId_nome_idx" ON "Fornecedor"("orgId", "nome");

CREATE TABLE "Funcionario" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "cargo" text,
  "tel" text,
  "equipe" text,
  "status" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "Funcionario_orgId_nome_idx" ON "Funcionario"("orgId", "nome");

-- Financeiro / Compras
CREATE TABLE "Compra" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "data" timestamptz NOT NULL,
  "obraId" uuid NOT NULL REFERENCES "Obra"("id") ON DELETE RESTRICT,
  "etapaCronId" uuid REFERENCES "EtapaCronograma"("id") ON DELETE SET NULL,
  "fornId" uuid REFERENCES "Fornecedor"("id") ON DELETE SET NULL,
  "cat" text NOT NULL,
  "desc" text NOT NULL,
  "qtd" numeric(14,4),
  "und" text,
  "vunit" numeric(14,4),
  "total" numeric(14,2) NOT NULL,
  "forma" text,
  "nf" text,
  "obs" text,
  "pago" boolean NOT NULL DEFAULT false,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "Compra_orgId_data_idx" ON "Compra"("orgId", "data");
CREATE INDEX "Compra_obraId_data_idx" ON "Compra"("obraId", "data");
CREATE INDEX "Compra_etapaCronId_idx" ON "Compra"("etapaCronId");
CREATE INDEX "Compra_fornId_idx" ON "Compra"("fornId");

CREATE TABLE "Lancamento" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "data" timestamptz NOT NULL,
  "tipo" text NOT NULL,
  "cat" text NOT NULL,
  "desc" text NOT NULL,
  "valor" numeric(14,2) NOT NULL,
  "obraId" uuid NOT NULL REFERENCES "Obra"("id") ON DELETE RESTRICT,
  "status" text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "Lancamento_orgId_data_idx" ON "Lancamento"("orgId", "data");
CREATE INDEX "Lancamento_orgId_tipo_status_idx" ON "Lancamento"("orgId", "tipo", "status");
CREATE INDEX "Lancamento_obraId_data_idx" ON "Lancamento"("obraId", "data");

-- Documentos
CREATE TABLE "PastaCliente" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "clienteId" uuid NOT NULL REFERENCES "Cliente"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "icone" text NOT NULL,
  "cor" text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "PastaCliente_orgId_clienteId_idx" ON "PastaCliente"("orgId", "clienteId");
CREATE INDEX "PastaCliente_clienteId_idx" ON "PastaCliente"("clienteId");

CREATE TABLE "DocumentoCliente" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orgId" uuid NOT NULL REFERENCES "Org"("id") ON DELETE CASCADE,
  "clienteId" uuid NOT NULL REFERENCES "Cliente"("id") ON DELETE CASCADE,
  "pastaId" uuid NOT NULL REFERENCES "PastaCliente"("id") ON DELETE CASCADE,
  "nome" text NOT NULL,
  "tipo" text,
  "tamanho" int,
  "data" timestamptz NOT NULL,
  "base64" text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "DocumentoCliente_orgId_clienteId_pastaId_idx" ON "DocumentoCliente"("orgId", "clienteId", "pastaId");
CREATE INDEX "DocumentoCliente_clienteId_idx" ON "DocumentoCliente"("clienteId");
CREATE INDEX "DocumentoCliente_pastaId_idx" ON "DocumentoCliente"("pastaId");


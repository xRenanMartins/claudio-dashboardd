export const PASTAS_DEFAULT = [
  { icone: "🪪", nome: "Documentos Pessoais", cor: "#1565C0" },
  { icone: "🏦", nome: "Planilhas do Banco", cor: "#2E7D32" },
  { icone: "📜", nome: "Certidões", cor: "#E65100" },
  { icone: "🏗️", nome: "Documentos da Obra", cor: "#6A1B9A" },
  { icone: "📁", nome: "Outros", cor: "#546E7A" },
] as const;

export const CATS_MAT = [
  "Concreto",
  "Aço / Ferragem",
  "Alvenaria",
  "Cobertura",
  "Elétrico",
  "Hidráulico",
  "Revestimento",
  "Mão de Obra",
  "Administrativo",
  "Outros",
] as const;

export const CATS_REC = [
  "Liberação Caixa",
  "Entrada Cliente",
  "FGTS",
  "Permuta",
  "Outros",
] as const;

export const CATS_DES = [
  "Material",
  "Mão de Obra",
  "Administrativo",
  "Equipamento",
  "Transporte",
  "Impostos",
  "Outros",
] as const;

export const FORMAS_PAG = [
  "PIX",
  "Boleto",
  "TED/DOC",
  "Cheque",
  "Dinheiro",
  "Cartão",
  "A prazo",
] as const;

export const STATUS_OBRA = ["Em andamento", "Concluída", "Paralisada", "Planejamento"] as const;

export const STATUS_ETAPA = [
  "Não iniciada",
  "Em andamento",
  "Concluída",
  "Pausada",
  "Cancelada",
] as const;

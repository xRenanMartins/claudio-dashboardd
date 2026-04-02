import { addDays, hojeISO } from "@/shared/lib/dates";
import type {
  Cliente,
  Compra,
  EtapaCronograma,
  Fornecedor,
  Funcionario,
  Lancamento,
  Obra,
} from "@/types/domain";

export const CLIENTES_SEED: Cliente[] = [
  {
    id: "cl1",
    nome: "Carlos Souza",
    cpf: "123.456.789-00",
    tel: "(11) 99999-1111",
    email: "carlos@email.com",
    cidade: "São Paulo",
    uf: "SP",
    obs: "",
  },
  {
    id: "cl2",
    nome: "Fernanda Costa",
    cpf: "987.654.321-00",
    tel: "(11) 88888-2222",
    email: "fernanda@email.com",
    cidade: "Campinas",
    uf: "SP",
    obs: "",
  },
  {
    id: "cl3",
    nome: "Roberto Alves",
    cpf: "111.222.333-44",
    tel: "(11) 77777-3333",
    email: "roberto@email.com",
    cidade: "Santo André",
    uf: "SP",
    obs: "",
  },
];

export const FUNC_SEED: Funcionario[] = [
  { id: "fn1", nome: "João Mestre", cargo: "Mestre de Obras", tel: "(11) 91111-0001", equipe: "Estrutura", status: "Ativo" },
  { id: "fn2", nome: "Ana Lima", cargo: "Engenheira Civil", tel: "(11) 92222-0002", equipe: "Gestão", status: "Ativo" },
  { id: "fn3", nome: "Pedro Santos", cargo: "Eletricista", tel: "(11) 93333-0003", equipe: "Elétrica", status: "Ativo" },
];

export const FORN_SEED: Fornecedor[] = [
  { id: "f1", nome: "Concretex SP", contato: "João Silva", tel: "(11)3333-1111", email: "", cnpj: "", cat: "Concreto", cidade: "SP", uf: "SP", obs: "" },
  { id: "f2", nome: "AçoMax", contato: "Maria Souza", tel: "(11)4444-2222", email: "", cnpj: "", cat: "Aço", cidade: "SP", uf: "SP", obs: "" },
  { id: "f3", nome: "Cerâmica Norte", contato: "Pedro Costa", tel: "(11)2222-3333", email: "", cnpj: "", cat: "Alvenaria", cidade: "SP", uf: "SP", obs: "" },
];

const h = hojeISO();

export const OBRAS_SEED: Obra[] = [
  {
    id: "o1",
    clienteId: "cl1",
    nome: "Residência Família Souza",
    endereco: "Rua das Flores, 10",
    cidade: "São Paulo",
    uf: "SP",
    valorVenda: 180000,
    financCaixa: 150000,
    entrada: 30000,
    lote: 48000,
    contratoNum: "CEF-2024-001",
    contratoBanco: "Caixa Econômica Federal",
    contratoAgente: "Ag. 0123",
    contratoData: "2024-01-05",
    dataInicio: "2024-01-10",
    dataPrevFim: "2024-12-10",
    status: "Em andamento",
    formasEntrada: [
      { tipo: "À vista", valor: 10000 },
      { tipo: "FGTS", valor: 12000 },
    ],
    vistorias: [
      { id: "v1", nome: "Lote", pct: 32, valorLib: 48000, dataLib: "2024-01-20", recebido: true },
      { id: "v2", nome: "Fundação", pct: 15, valorLib: 22500, dataLib: "2024-03-15", recebido: true },
      { id: "v3", nome: "Alvenaria", pct: 15, valorLib: 22500, dataLib: addDays(h, 10), recebido: false },
    ],
    notas: [{ id: "n1", data: "2024-01-10", autor: "Ana Lima", texto: "Início das obras." }],
  },
  {
    id: "o2",
    clienteId: "cl2",
    nome: "Casa Térrea – Fernanda Costa",
    endereco: "Av. Brasil, 500",
    cidade: "Campinas",
    uf: "SP",
    valorVenda: 220000,
    financCaixa: 190000,
    entrada: 30000,
    lote: 55000,
    contratoNum: "CEF-2024-002",
    contratoBanco: "Caixa Econômica Federal",
    contratoAgente: "Ag. 0456",
    contratoData: "2024-02-01",
    dataInicio: "2024-02-01",
    dataPrevFim: "2025-01-31",
    status: "Em andamento",
    formasEntrada: [{ tipo: "Parcelado direto", valor: 20000, parcelas: 6 }],
    vistorias: [
      { id: "v1", nome: "Lote", pct: 29, valorLib: 55000, dataLib: "2024-02-10", recebido: true },
      { id: "v2", nome: "Estrutura", pct: 20, valorLib: 38000, dataLib: addDays(h, 25), recebido: false },
    ],
    notas: [],
  },
];

export const ETAPAS_SEED: EtapaCronograma[] = [
  { id: "ec1", obraId: "o1", nome: "Fundação", resp: "fn1", pctReal: 100, dtPrevIni: "2024-01-10", dtPrevFim: "2024-03-14", dtRealIni: "2024-01-10", dtRealFim: "2024-03-16", depId: "", status: "Concluída", obs: "" },
  { id: "ec2", obraId: "o1", nome: "Estrutura", resp: "fn2", pctReal: 100, dtPrevIni: "2024-03-15", dtPrevFim: "2024-06-09", dtRealIni: "2024-03-17", dtRealFim: "2024-06-10", depId: "ec1", status: "Concluída", obs: "" },
  { id: "ec3", obraId: "o1", nome: "Alvenaria", resp: "fn1", pctReal: 65, dtPrevIni: "2024-06-10", dtPrevFim: "2024-08-30", dtRealIni: "2024-06-11", dtRealFim: "", depId: "ec2", status: "Em andamento", obs: "" },
];

export const COMPRAS_SEED: Compra[] = [
  { id: "cp1", data: "2024-02-05", obraId: "o1", etapaCronId: "ec1", fornId: "f1", cat: "Concreto", desc: "Concreto usinado fck25", qtd: 96, und: "m³", vunit: 400, total: 38400, forma: "PIX", nf: "NF 1234", obs: "", pago: true },
  { id: "cp2", data: "2024-04-12", obraId: "o1", etapaCronId: "ec3", fornId: "f3", cat: "Alvenaria", desc: "Tijolos 8 furos", qtd: 15000, und: "un", vunit: 0.75, total: 11250, forma: "PIX", nf: "", obs: "", pago: true },
];

export const LANC_SEED: Lancamento[] = [
  { id: "lc1", data: "2024-06-01", tipo: "receita", cat: "Liberação Caixa", desc: "Vistoria Estrutura", valor: 27000, obraId: "o1", status: "recebido" },
  { id: "lc2", data: "2024-06-03", tipo: "despesa", cat: "Material", desc: "Concreto – NF 1234", valor: 8400, obraId: "o1", status: "pago" },
  { id: "lc3", data: addDays(h, 5), tipo: "receita", cat: "Liberação Caixa", desc: "Vistoria Alvenaria", valor: 22500, obraId: "o1", status: "previsto" },
  { id: "lc4", data: addDays(h, 25), tipo: "receita", cat: "Liberação Caixa", desc: "Vistoria Estrutura – Fernanda", valor: 38000, obraId: "o2", status: "previsto" },
];

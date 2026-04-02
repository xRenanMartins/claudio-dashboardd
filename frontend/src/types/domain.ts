export interface Cliente {
  id: string;
  nome: string;
  cpf?: string;
  tel?: string;
  email?: string;
  cidade?: string;
  uf?: string;
  obs?: string;
}

export interface Funcionario {
  id: string;
  nome: string;
  cargo?: string;
  tel?: string;
  equipe?: string;
  status?: string;
}

export interface Fornecedor {
  id: string;
  nome: string;
  contato?: string;
  tel?: string;
  email?: string;
  cnpj?: string;
  cat?: string;
  cidade?: string;
  uf?: string;
  obs?: string;
}

export interface Vistoria {
  id: string;
  nome: string;
  pct: number | string;
  valorLib: number | string;
  dataLib: string;
  recebido: boolean;
}

export interface NotaObra {
  id: string;
  data: string;
  autor: string;
  texto: string;
}

export interface FormaEntrada {
  tipo: string;
  valor: number | string;
  parcelas?: number;
}

export interface Obra {
  id: string;
  clienteId: string;
  nome?: string;
  endereco?: string;
  cidade?: string;
  uf?: string;
  valorVenda?: number | string;
  financCaixa?: number | string;
  entrada?: number | string;
  lote?: number | string;
  contratoNum?: string;
  contratoBanco?: string;
  contratoAgente?: string;
  contratoData?: string;
  dataInicio?: string;
  dataPrevFim?: string;
  status?: string;
  formasEntrada?: FormaEntrada[];
  vistorias?: Vistoria[];
  notas?: NotaObra[];
}

export interface EtapaCronograma {
  id: string;
  obraId: string;
  nome: string;
  resp: string;
  pctReal: number | string;
  dtPrevIni: string;
  dtPrevFim: string;
  dtRealIni: string;
  dtRealFim: string;
  depId: string;
  status: string;
  obs?: string;
}

export interface Compra {
  id: string;
  data: string;
  obraId: string;
  etapaCronId?: string;
  fornId?: string;
  cat: string;
  desc: string;
  qtd?: number | string;
  und?: string;
  vunit?: number | string;
  total: number | string;
  forma?: string;
  nf?: string;
  obs?: string;
  pago: boolean;
}

export type LancamentoTipo = "receita" | "despesa";
export type LancamentoStatus = "recebido" | "pago" | "previsto" | "cancelado";

export interface Lancamento {
  id: string;
  data: string;
  tipo: LancamentoTipo;
  cat: string;
  desc: string;
  valor: number | string;
  obraId: string;
  status: LancamentoStatus;
}

export interface PastaCliente {
  id: string;
  clienteId: string;
  nome: string;
  icone: string;
  cor: string;
}

export interface DocumentoCliente {
  id: string;
  clienteId: string;
  pastaId: string;
  nome: string;
  tipo?: string;
  tamanho?: number;
  data: string;
  base64: string;
}

export type MenuId = "dashboard" | "obras" | "financeiro" | "compras" | "cadastro";
export type SubPageId =
  | ""
  | "lista"
  | "cronograma"
  | "vistorias"
  | "fluxo"
  | "contasrec"
  | "contaspag"
  | "projecao"
  | "lancamentos"
  | "centrocusto"
  | "forn_comp"
  | "clientes"
  | "documentos"
  | "funcionarios"
  | "fornecedores";

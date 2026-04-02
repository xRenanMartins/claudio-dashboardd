import {
  alertasVistorias14d,
  filterCompras,
  filterLancamentos,
  filterObras,
  type CompraFilters,
  type LancamentoFilters,
  type ObraFilters,
} from "@/domain/selectors/filters";
import { appStorage } from "@/services/storage";
import { CATS_DES, CATS_MAT, CATS_REC } from "@/shared/constants/catalogs";
import {
  CLIENTES_SEED,
  COMPRAS_SEED,
  ETAPAS_SEED,
  FORN_SEED,
  FUNC_SEED,
  LANC_SEED,
  OBRAS_SEED,
} from "@/shared/data/seeds";
import { hojeISO } from "@/shared/lib/dates";
import { createId } from "@/shared/lib/id";
import type {
  Cliente,
  Compra,
  DocumentoCliente,
  EtapaCronograma,
  Fornecedor,
  Funcionario,
  Lancamento,
  LancamentoTipo,
  MenuId,
  Obra,
  PastaCliente,
  SubPageId,
} from "@/types/domain";
import { create } from "zustand";

type DelTarget = { tipo: string; id: string } | null;

const STORAGE_MAP = [
  ["cm_obras", "obras"] as const,
  ["cm_compras", "compras"] as const,
  ["cm_lancamentos", "lancamentos"] as const,
  ["cm_etapas", "etapasCron"] as const,
  ["cm_clientes", "clientes"] as const,
  ["cm_funcionarios", "funcionarios"] as const,
  ["cm_fornecedores", "fornecedores"] as const,
  ["cm_pastas", "pastas"] as const,
  ["cm_documentos", "documentos"] as const,
];

export type ConstructionState = {
  obras: Obra[];
  compras: Compra[];
  lancamentos: Lancamento[];
  etapasCron: EtapaCronograma[];
  clientes: Cliente[];
  funcionarios: Funcionario[];
  fornecedores: Fornecedor[];
  pastas: PastaCliente[];
  documentos: DocumentoCliente[];
  menu: MenuId;
  sub: SubPageId;
  sideOpen: boolean;
  expandedMenu: Record<string, boolean>;
  toast: string;
  fcObra: string;
  fcCat: string;
  fcBusca: string;
  fcPago: string;
  ffTipo: string;
  ffObra: string;
  ffStatus: string;
  ffPeriodo: string;
  foStatus: string;
  foBusca: string;
  cronObra: string;
  docClienteSel: string;
  mObra: boolean;
  mCompra: boolean;
  mLanc: boolean;
  mEtapa: boolean;
  mCliente: boolean;
  mFuncionario: boolean;
  mFornecedor: boolean;
  mObDet: Obra | null;
  mClDet: Cliente | null;
  mDel: DelTarget;
  editId: string | null;
  fObra: Partial<Obra>;
  fCompra: Partial<Compra>;
  fLanc: Partial<Lancamento>;
  fEtapa: Partial<EtapaCronograma>;
  fCliente: Partial<Cliente>;
  fFuncionario: Partial<Funcionario>;
  fFornecedor: Partial<Fornecedor>;
  clienteDetAba: string;
};

export type ConstructionActions = {
  setObras: (u: Obra[] | ((p: Obra[]) => Obra[])) => Promise<void>;
  setCompras: (u: Compra[] | ((p: Compra[]) => Compra[])) => Promise<void>;
  setLancamentos: (u: Lancamento[] | ((p: Lancamento[]) => Lancamento[])) => Promise<void>;
  setEtapasCron: (u: EtapaCronograma[] | ((p: EtapaCronograma[]) => EtapaCronograma[])) => Promise<void>;
  setClientes: (u: Cliente[] | ((p: Cliente[]) => Cliente[])) => Promise<void>;
  setFuncionarios: (u: Funcionario[] | ((p: Funcionario[]) => Funcionario[])) => Promise<void>;
  setFornecedores: (u: Fornecedor[] | ((p: Fornecedor[]) => Fornecedor[])) => Promise<void>;
  setPastas: (u: PastaCliente[] | ((p: PastaCliente[]) => PastaCliente[])) => Promise<void>;
  setDocumentos: (u: DocumentoCliente[] | ((p: DocumentoCliente[]) => DocumentoCliente[])) => Promise<void>;
  setMenu: (m: MenuId) => void;
  setSub: (s: SubPageId) => void;
  setSideOpen: (v: boolean | ((p: boolean) => boolean)) => void;
  setExpandedMenu: (u: Record<string, boolean> | ((p: Record<string, boolean>) => Record<string, boolean>)) => void;
  setToast: (t: string) => void;
  showToast: (m: string) => void;
  setFcObra: (v: string) => void;
  setFcCat: (v: string) => void;
  setFcBusca: (v: string) => void;
  setFcPago: (v: string) => void;
  setFfTipo: (v: string) => void;
  setFfObra: (v: string) => void;
  setFfStatus: (v: string) => void;
  setFfPeriodo: (v: string) => void;
  setFoStatus: (v: string) => void;
  setFoBusca: (v: string) => void;
  setCronObra: (v: string) => void;
  setDocClienteSel: (v: string) => void;
  setMObra: (v: boolean) => void;
  setMCompra: (v: boolean) => void;
  setMLanc: (v: boolean) => void;
  setMEtapa: (v: boolean) => void;
  setMCliente: (v: boolean) => void;
  setMFuncionario: (v: boolean) => void;
  setMFornecedor: (v: boolean) => void;
  setMObDet: (v: Obra | null | ((p: Obra | null) => Obra | null)) => void;
  setMClDet: (v: Cliente | null) => void;
  setMDel: (v: DelTarget) => void;
  setEditId: (v: string | null) => void;
  setFObra: (u: Partial<Obra> | ((p: Partial<Obra>) => Partial<Obra>)) => void;
  setFCompra: (u: Partial<Compra> | ((p: Partial<Compra>) => Partial<Compra>)) => void;
  setFLanc: (u: Partial<Lancamento> | ((p: Partial<Lancamento>) => Partial<Lancamento>)) => void;
  setFEtapa: (u: Partial<EtapaCronograma> | ((p: Partial<EtapaCronograma>) => Partial<EtapaCronograma>)) => void;
  setFCliente: (u: Partial<Cliente> | ((p: Partial<Cliente>) => Partial<Cliente>)) => void;
  setFFuncionario: (u: Partial<Funcionario> | ((p: Partial<Funcionario>) => Partial<Funcionario>)) => void;
  setFFornecedor: (u: Partial<Fornecedor> | ((p: Partial<Fornecedor>) => Partial<Fornecedor>)) => void;
  setClienteDetAba: (v: string) => void;
  obraNome: (id: string) => string;
  clienteNome: (id: string) => string;
  fnNome: (id: string) => string;
  fornNome: (id: string) => string;
  etapaNome: (id: string) => string;
  navTo: (m: MenuId, s?: SubPageId) => void;
  salvarObra: () => Promise<void>;
  salvarCompra: () => Promise<void>;
  salvarLanc: () => Promise<void>;
  salvarEtapa: () => Promise<void>;
  salvarCliente: () => Promise<void>;
  salvarFuncionario: () => Promise<void>;
  salvarFornecedor: () => Promise<void>;
  abrirObra: (o?: Obra | null) => void;
  abrirCompra: (c?: Compra | null) => void;
  abrirLanc: (l?: Lancamento | null, tipo?: LancamentoTipo) => void;
  abrirEtapa: (e?: EtapaCronograma | null) => void;
  confirmarDelete: () => Promise<void>;
  ensureDefaults: () => void;
};

export type ConstructionStore = ConstructionState & ConstructionActions;

export const selectPaginaAtual = (s: ConstructionStore): SubPageId | MenuId => s.sub || s.menu;

let toastTimer: ReturnType<typeof setTimeout> | null = null;

function applyEntity<K extends keyof ConstructionState>(
  sliceKey: K,
  storageKey: string,
  updater: ConstructionState[K] | ((p: ConstructionState[K]) => ConstructionState[K]),
  set: (partial: Partial<ConstructionState>) => void,
  get: () => ConstructionStore
) {
  const prev = get()[sliceKey];
  const next =
    typeof updater === "function" ? (updater as (p: ConstructionState[K]) => ConstructionState[K])(prev) : updater;
  set({ [sliceKey]: next } as Partial<ConstructionState>);
  void appStorage.set(storageKey, next as never);
}

const initialState: ConstructionState = {
  obras: OBRAS_SEED,
  compras: COMPRAS_SEED,
  lancamentos: LANC_SEED,
  etapasCron: ETAPAS_SEED,
  clientes: CLIENTES_SEED,
  funcionarios: FUNC_SEED,
  fornecedores: FORN_SEED,
  pastas: [],
  documentos: [],
  menu: "dashboard",
  sub: "",
  sideOpen: true,
  expandedMenu: { obras: true, financeiro: false, compras: false, cadastro: false },
  toast: "",
  fcObra: "",
  fcCat: "",
  fcBusca: "",
  fcPago: "",
  ffTipo: "",
  ffObra: "",
  ffStatus: "",
  ffPeriodo: "todos",
  foStatus: "",
  foBusca: "",
  cronObra: "",
  docClienteSel: "",
  mObra: false,
  mCompra: false,
  mLanc: false,
  mEtapa: false,
  mCliente: false,
  mFuncionario: false,
  mFornecedor: false,
  mObDet: null,
  mClDet: null,
  mDel: null,
  editId: null,
  fObra: {},
  fCompra: {},
  fLanc: {},
  fEtapa: {},
  fCliente: {},
  fFuncionario: {},
  fFornecedor: {},
  clienteDetAba: "info",
};

export const useConstructionStore = create<ConstructionStore>()((set, get) => ({
  ...initialState,

  setObras: async (u) => applyEntity("obras", "cm_obras", u, set, get),
  setCompras: async (u) => applyEntity("compras", "cm_compras", u, set, get),
  setLancamentos: async (u) => applyEntity("lancamentos", "cm_lancamentos", u, set, get),
  setEtapasCron: async (u) => applyEntity("etapasCron", "cm_etapas", u, set, get),
  setClientes: async (u) => applyEntity("clientes", "cm_clientes", u, set, get),
  setFuncionarios: async (u) => applyEntity("funcionarios", "cm_funcionarios", u, set, get),
  setFornecedores: async (u) => applyEntity("fornecedores", "cm_fornecedores", u, set, get),
  setPastas: async (u) => applyEntity("pastas", "cm_pastas", u, set, get),
  setDocumentos: async (u) => applyEntity("documentos", "cm_documentos", u, set, get),

  setMenu: (m) => set({ menu: m }),
  setSub: (s) => set({ sub: s }),
  setSideOpen: (v) => set((s) => ({ sideOpen: typeof v === "function" ? v(s.sideOpen) : v })),
  setExpandedMenu: (u) =>
    set((s) => ({ expandedMenu: typeof u === "function" ? u(s.expandedMenu) : u })),
  setToast: (t) => set({ toast: t }),
  showToast: (m) => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: m });
    toastTimer = setTimeout(() => {
      set({ toast: "" });
      toastTimer = null;
    }, 2000);
  },
  setFcObra: (v) => set({ fcObra: v }),
  setFcCat: (v) => set({ fcCat: v }),
  setFcBusca: (v) => set({ fcBusca: v }),
  setFcPago: (v) => set({ fcPago: v }),
  setFfTipo: (v) => set({ ffTipo: v }),
  setFfObra: (v) => set({ ffObra: v }),
  setFfStatus: (v) => set({ ffStatus: v }),
  setFfPeriodo: (v) => set({ ffPeriodo: v }),
  setFoStatus: (v) => set({ foStatus: v }),
  setFoBusca: (v) => set({ foBusca: v }),
  setCronObra: (v) => set({ cronObra: v }),
  setDocClienteSel: (v) => set({ docClienteSel: v }),
  setMObra: (v) => set({ mObra: v }),
  setMCompra: (v) => set({ mCompra: v }),
  setMLanc: (v) => set({ mLanc: v }),
  setMEtapa: (v) => set({ mEtapa: v }),
  setMCliente: (v) => set({ mCliente: v }),
  setMFuncionario: (v) => set({ mFuncionario: v }),
  setMFornecedor: (v) => set({ mFornecedor: v }),
  setMObDet: (v) =>
    set((s) => ({ mObDet: typeof v === "function" ? (v as (p: Obra | null) => Obra | null)(s.mObDet) : v })),
  setMClDet: (v) => set({ mClDet: v }),
  setMDel: (v) => set({ mDel: v }),
  setEditId: (v) => set({ editId: v }),
  setFObra: (u) => set((s) => ({ fObra: typeof u === "function" ? u(s.fObra) : u })),
  setFCompra: (u) => set((s) => ({ fCompra: typeof u === "function" ? u(s.fCompra) : u })),
  setFLanc: (u) => set((s) => ({ fLanc: typeof u === "function" ? u(s.fLanc) : u })),
  setFEtapa: (u) => set((s) => ({ fEtapa: typeof u === "function" ? u(s.fEtapa) : u })),
  setFCliente: (u) => set((s) => ({ fCliente: typeof u === "function" ? u(s.fCliente) : u })),
  setFFuncionario: (u) => set((s) => ({ fFuncionario: typeof u === "function" ? u(s.fFuncionario) : u })),
  setFFornecedor: (u) => set((s) => ({ fFornecedor: typeof u === "function" ? u(s.fFornecedor) : u })),
  setClienteDetAba: (v) => set({ clienteDetAba: v }),

  obraNome: (id) => get().obras.find((o) => o.id === id)?.nome || "Geral",
  clienteNome: (id) => get().clientes.find((c) => c.id === id)?.nome || "—",
  fnNome: (id) => get().funcionarios.find((f) => f.id === id)?.nome || "—",
  fornNome: (id) => get().fornecedores.find((f) => f.id === id)?.nome || "Sem fornecedor",
  etapaNome: (id) => get().etapasCron.find((e) => e.id === id)?.nome || "—",

  navTo: (m, s = "") => {
    set({ menu: m, sub: s, expandedMenu: { ...get().expandedMenu, [m]: true } });
  },

  salvarObra: async () => {
    const s = get();
    if (!s.fObra.clienteId || !s.fObra.valorVenda) {
      alert("Preencha cliente e valor!");
      return;
    }
    const o: Obra = {
      vistorias: [],
      formasEntrada: [],
      notas: [],
      ...(s.fObra as Obra),
    };
    await get().setObras((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...o } : x)) : [...p, { ...o, id: createId() }]
    );
    set({ mObra: false });
    get().showToast("Obra salva!");
  },

  salvarCompra: async () => {
    const s = get();
    if (!s.fCompra.desc || !s.fCompra.total) {
      alert("Preencha descrição e total!");
      return;
    }
    const row = s.fCompra as Compra;
    await get().setCompras((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...row } : x)) : [{ ...row, id: createId() }, ...p]
    );
    set({ mCompra: false });
    get().showToast("Compra salva!");
  },

  salvarLanc: async () => {
    const s = get();
    if (!s.fLanc.desc || !s.fLanc.valor) {
      alert("Preencha descrição e valor!");
      return;
    }
    const row = s.fLanc as Lancamento;
    await get().setLancamentos((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...row } : x)) : [{ ...row, id: createId() }, ...p]
    );
    set({ mLanc: false });
    get().showToast("Salvo!");
  },

  salvarEtapa: async () => {
    const s = get();
    if (!s.fEtapa.nome || !s.fEtapa.obraId) {
      alert("Preencha nome e obra!");
      return;
    }
    const row = s.fEtapa as EtapaCronograma;
    await get().setEtapasCron((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...row } : x)) : [...p, { ...row, id: createId() }]
    );
    set({ mEtapa: false });
    get().showToast("Salvo!");
  },

  salvarCliente: async () => {
    const s = get();
    if (!s.fCliente.nome) {
      alert("Preencha o nome!");
      return;
    }
    const row = s.fCliente as Cliente;
    await get().setClientes((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...row } : x)) : [...p, { ...row, id: createId() }]
    );
    set({ mCliente: false });
    get().showToast("Cliente salvo!");
  },

  salvarFuncionario: async () => {
    const s = get();
    if (!s.fFuncionario.nome) {
      alert("Preencha o nome!");
      return;
    }
    const row = s.fFuncionario as Funcionario;
    await get().setFuncionarios((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...row } : x)) : [...p, { ...row, id: createId() }]
    );
    set({ mFuncionario: false });
    get().showToast("Salvo!");
  },

  salvarFornecedor: async () => {
    const s = get();
    if (!s.fFornecedor.nome) {
      alert("Preencha o nome!");
      return;
    }
    const row = s.fFornecedor as Fornecedor;
    await get().setFornecedores((p) =>
      s.editId ? p.map((x) => (x.id === s.editId ? { ...x, ...row } : x)) : [...p, { ...row, id: createId() }]
    );
    set({ mFornecedor: false });
    get().showToast("Salvo!");
  },

  abrirObra: (o = null) => {
    set({
      editId: o?.id ?? null,
      fObra: o
        ? { ...o }
        : {
            clienteId: "",
            nome: "",
            endereco: "",
            cidade: "",
            uf: "",
            valorVenda: "",
            financCaixa: "",
            entrada: "",
            lote: "",
            contratoNum: "",
            contratoBanco: "Caixa Econômica Federal",
            contratoAgente: "",
            contratoData: "",
            dataInicio: hojeISO(),
            dataPrevFim: "",
            status: "Em andamento",
            formasEntrada: [],
            vistorias: [],
            notas: [],
          },
      mObra: true,
    });
  },

  abrirCompra: (c = null) => {
    set({
      editId: c?.id ?? null,
      fCompra: c
        ? { ...c }
        : {
            data: hojeISO(),
            obraId: "",
            etapaCronId: "",
            fornId: "",
            cat: CATS_MAT[0],
            desc: "",
            qtd: "",
            und: "un",
            vunit: "",
            total: "",
            forma: "PIX",
            nf: "",
            obs: "",
            pago: false,
          },
      mCompra: true,
    });
  },

  abrirLanc: (l = null, tipo = "receita") => {
    set({
      editId: l?.id ?? null,
      fLanc: l
        ? { ...l }
        : {
            data: hojeISO(),
            tipo,
            cat: tipo === "receita" ? CATS_REC[0] : CATS_DES[0],
            desc: "",
            valor: "",
            obraId: "",
            status: "previsto",
          },
      mLanc: true,
    });
  },

  abrirEtapa: (e = null) => {
    const cronObra = get().cronObra;
    set({
      editId: e?.id ?? null,
      fEtapa: e
        ? { ...e }
        : {
            obraId: cronObra,
            nome: "",
            resp: "",
            pctReal: 0,
            dtPrevIni: hojeISO(),
            dtPrevFim: "",
            dtRealIni: "",
            dtRealFim: "",
            depId: "",
            status: "Não iniciada",
            obs: "",
          },
      mEtapa: true,
    });
  },

  confirmarDelete: async () => {
    const s = get();
    if (!s.mDel) return;
    const { tipo, id } = s.mDel;
    if (tipo === "lanc") await get().setLancamentos((p) => p.filter((x) => x.id !== id));
    if (tipo === "compra") await get().setCompras((p) => p.filter((x) => x.id !== id));
    if (tipo === "etapa") await get().setEtapasCron((p) => p.filter((x) => x.id !== id));
    if (tipo === "cliente") await get().setClientes((p) => p.filter((x) => x.id !== id));
    if (tipo === "func") await get().setFuncionarios((p) => p.filter((x) => x.id !== id));
    if (tipo === "forn") await get().setFornecedores((p) => p.filter((x) => x.id !== id));
    set({ mDel: null });
    get().showToast("Excluído.");
  },

  ensureDefaults: () => {
    const s = get();
    if (s.obras.length && !s.cronObra) set({ cronObra: s.obras[0].id });
    if (s.clientes.length && !s.docClienteSel) set({ docClienteSel: s.clientes[0].id });
  },
}));

/** Carrega todas as chaves `cm_*` em paralelo e aplica ao store (uma única atualização). */
export async function hydrateConstructionStore(): Promise<void> {
  const results = await Promise.all(
    STORAGE_MAP.map(async ([storageKey, stateKey]) => {
      const v = await appStorage.get<never>(storageKey);
      return [stateKey, v] as const;
    })
  );
  const patch: Partial<ConstructionState> = {};
  for (const [stateKey, v] of results) {
    if (v != null) (patch as Record<string, unknown>)[stateKey] = v;
  }
  if (Object.keys(patch).length > 0) {
    useConstructionStore.setState(patch as Partial<ConstructionStore>);
  }
  useConstructionStore.getState().ensureDefaults();
}

export function selectLancFilt(s: ConstructionStore): Lancamento[] {
  const filters: LancamentoFilters = {
    ffTipo: s.ffTipo,
    ffObra: s.ffObra,
    ffStatus: s.ffStatus,
    ffPeriodo: s.ffPeriodo,
  };
  return filterLancamentos(s.lancamentos, filters);
}

export function selectComprasFilt(s: ConstructionStore): Compra[] {
  const filters: CompraFilters = {
    fcObra: s.fcObra,
    fcCat: s.fcCat,
    fcPago: s.fcPago,
    fcBusca: s.fcBusca,
  };
  return filterCompras(s.compras, filters);
}

export function selectObrasFilt(s: ConstructionStore): Obra[] {
  const filters: ObraFilters = { foStatus: s.foStatus, foBusca: s.foBusca };
  return filterObras(s.obras, filters, s.clienteNome);
}

export function selectRecReal(s: ConstructionStore): number {
  return s.lancamentos
    .filter((l) => l.tipo === "receita" && l.status === "recebido")
    .reduce((a, l) => a + (+l.valor || 0), 0);
}

export function selectDesReal(s: ConstructionStore): number {
  return s.lancamentos
    .filter((l) => l.tipo === "despesa" && l.status === "pago")
    .reduce((a, l) => a + (+l.valor || 0), 0);
}

export function selectAlertasVist(s: ConstructionStore) {
  return alertasVistorias14d(s.obras);
}

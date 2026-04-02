/**
 * Ponto de entrada do estado global (Zustand).
 * Preferir `useConstructionStore(selector)` ou `useShallow` para evitar re-renders globais.
 */
export {
  hydrateConstructionStore,
  selectAlertasVist,
  selectComprasFilt,
  selectDesReal,
  selectLancFilt,
  selectObrasFilt,
  selectPaginaAtual,
  selectRecReal,
  useConstructionStore,
} from "@/store/constructionStore";
export type { ConstructionStore } from "@/store/constructionStore";

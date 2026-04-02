import { diffDays, hojeISO } from "@/shared/lib/dates";
import type { Compra, Lancamento, Obra } from "@/types/domain";

export type LancamentoFilters = {
  ffTipo: string;
  ffObra: string;
  ffStatus: string;
  ffPeriodo: string;
};

export function filterLancamentos(list: Lancamento[], f: LancamentoFilters): Lancamento[] {
  const hoje2 = new Date();
  hoje2.setHours(0, 0, 0, 0);

  const filtrarPeriodo = (l: Lancamento) => {
    const d = new Date(l.data + "T00:00:00");
    if (f.ffPeriodo === "semana")
      return d >= hoje2 && d <= new Date(hoje2.getTime() + 7 * 86400000);
    if (f.ffPeriodo === "mes") return d >= hoje2 && d <= new Date(hoje2.getTime() + 30 * 86400000);
    if (f.ffPeriodo === "long") return d > new Date(hoje2.getTime() + 30 * 86400000);
    if (f.ffPeriodo === "vencidos") return d < hoje2 && l.status === "previsto";
    return true;
  };

  return list.filter((l) => {
    if (f.ffTipo && l.tipo !== f.ffTipo) return false;
    if (f.ffObra && l.obraId !== f.ffObra) return false;
    if (f.ffStatus && l.status !== f.ffStatus) return false;
    return filtrarPeriodo(l);
  });
}

export type CompraFilters = { fcObra: string; fcCat: string; fcPago: string; fcBusca: string };

export function filterCompras(list: Compra[], f: CompraFilters): Compra[] {
  return list.filter((c) => {
    if (f.fcObra && c.obraId !== f.fcObra) return false;
    if (f.fcCat && c.cat !== f.fcCat) return false;
    if (f.fcPago === "pago" && !c.pago) return false;
    if (f.fcPago === "aberto" && c.pago) return false;
    if (f.fcBusca && !c.desc.toLowerCase().includes(f.fcBusca.toLowerCase())) return false;
    return true;
  });
}

export type ObraFilters = { foStatus: string; foBusca: string };

export function filterObras(
  list: Obra[],
  f: ObraFilters,
  clienteNome: (id: string) => string
): Obra[] {
  return list.filter((o) => {
    if (f.foStatus && o.status !== f.foStatus) return false;
    if (f.foBusca) {
      const q = f.foBusca.toLowerCase();
      if (
        !o.nome?.toLowerCase().includes(q) &&
        !clienteNome(o.clienteId).toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}

/** Vistorias pendentes com liberação nos próximos 14 dias (inclui hoje). */
export function alertasVistorias14d(obras: Obra[]) {
  const h = hojeISO();
  return obras.flatMap((o) =>
    (o.vistorias || []).filter(
      (v) =>
        !v.recebido &&
        v.dataLib &&
        diffDays(h, v.dataLib) < 14 &&
        diffDays(h, v.dataLib) >= 0
    )
  );
}

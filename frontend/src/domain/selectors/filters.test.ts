import { alertasVistorias14d, filterLancamentos } from "@/domain/selectors/filters";
import type { Lancamento, Obra } from "@/types/domain";

describe("filterLancamentos", () => {
  const list: Lancamento[] = [
    { id: "1", data: "2099-01-01", tipo: "receita", cat: "X", desc: "a", valor: 100, obraId: "o1", status: "previsto" },
    { id: "2", data: "2000-01-01", tipo: "despesa", cat: "Y", desc: "b", valor: 50, obraId: "o1", status: "previsto" },
  ];

  it("filtra por tipo", () => {
    const r = filterLancamentos(list, { ffTipo: "receita", ffObra: "", ffStatus: "", ffPeriodo: "todos" });
    expect(r).toHaveLength(1);
    expect(r[0].id).toBe("1");
  });

  it("filtra por obra", () => {
    const r = filterLancamentos(list, { ffTipo: "", ffObra: "o1", ffStatus: "", ffPeriodo: "todos" });
    expect(r).toHaveLength(2);
  });
});

describe("alertasVistorias14d", () => {
  it("retorna vistorias pendentes com data dentro da janela", () => {
    const today = new Date().toISOString().slice(0, 10);
    const obras: Obra[] = [
      {
        id: "o1",
        clienteId: "c1",
        vistorias: [
          { id: "v1", nome: "A", pct: 10, valorLib: 1000, dataLib: today, recebido: false },
          { id: "v2", nome: "B", pct: 10, valorLib: 1000, dataLib: "2099-01-01", recebido: false },
        ],
      },
    ];
    const a = alertasVistorias14d(obras);
    expect(a.some((v) => v.id === "v1")).toBe(true);
    expect(a.some((v) => v.id === "v2")).toBe(false);
  });
});

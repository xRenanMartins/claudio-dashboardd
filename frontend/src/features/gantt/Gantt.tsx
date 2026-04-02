import { diffDays, hojeISO } from "@/shared/lib/dates";
import { colors as C } from "@/shared/theme/colors";
import { Badge, Bar } from "@/shared/ui/Primitives";
import type { EtapaCronograma, Funcionario } from "@/types/domain";
import React from "react";

type Props = { etapas: EtapaCronograma[]; funcionarios: Funcionario[] };

export const Gantt = React.memo(function Gantt({ etapas, funcionarios }: Props) {
  const fnNome = (id: string) => funcionarios.find((f) => f.id === id)?.nome || "—";

  if (!etapas.length) {
    return (
      <div style={{ color: C.text3, padding: 24, textAlign: "center" }}>Nenhuma etapa.</div>
    );
  }

  const datas = etapas.flatMap((e) => [e.dtPrevIni, e.dtPrevFim, e.dtRealIni, e.dtRealFim].filter(Boolean));
  const minD = datas.reduce((a, b) => (a < b ? a : b));
  const maxD = datas.reduce((a, b) => (a > b ? a : b));
  const total = Math.max(1, diffDays(minD, maxD));

  const bar = (s: string, e: string) => {
    if (!s || !e) return null;
    const l = Math.max(0, diffDays(minD, s));
    const w = Math.max(1, diffDays(s, e));
    return { left: (l / total) * 100, width: Math.max(1, (w / total) * 100) };
  };

  const hoje = hojeISO();
  const corSt: Record<string, string> = {
    Concluída: C.green,
    "Em andamento": C.blue,
    "Não iniciada": C.gray,
    Pausada: C.amber,
    Cancelada: C.red,
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr>
            <th
              style={{
                background: C.surf,
                padding: "8px 12px",
                textAlign: "left",
                fontSize: 10.5,
                fontWeight: 700,
                color: C.text3,
                textTransform: "uppercase",
                borderBottom: `2px solid ${C.border}`,
                minWidth: 140,
              }}
            >
              Etapa
            </th>
            <th
              style={{
                background: C.surf,
                padding: "8px 12px",
                textAlign: "left",
                fontSize: 10.5,
                fontWeight: 700,
                color: C.text3,
                textTransform: "uppercase",
                borderBottom: `2px solid ${C.border}`,
                minWidth: 90,
              }}
            >
              Resp.
            </th>
            <th
              style={{
                background: C.surf,
                padding: "8px 12px",
                textAlign: "center",
                fontSize: 10.5,
                fontWeight: 700,
                color: C.text3,
                textTransform: "uppercase",
                borderBottom: `2px solid ${C.border}`,
                minWidth: 50,
              }}
            >
              %
            </th>
            <th
              style={{
                background: C.surf,
                padding: "8px 12px",
                fontSize: 10.5,
                fontWeight: 700,
                color: C.text3,
                textTransform: "uppercase",
                borderBottom: `2px solid ${C.border}`,
                minWidth: 340,
              }}
            >
              Timeline
            </th>
          </tr>
        </thead>
        <tbody>
          {etapas.map((e) => {
            const prev = bar(e.dtPrevIni, e.dtPrevFim);
            const real = bar(e.dtRealIni, e.dtRealFim || hoje);
            const cor = corSt[e.status] || C.gray;
            return (
              <tr key={e.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                <td style={{ padding: "10px 12px" }}>
                  <div style={{ fontWeight: 600 }}>{e.nome}</div>
                  <Badge label={e.status} cor={e.status} />
                </td>
                <td style={{ padding: "10px 12px", color: C.text2, fontSize: 12 }}>{fnNome(e.resp)}</td>
                <td style={{ padding: "10px 12px", textAlign: "center" }}>
                  <div style={{ fontWeight: 700, color: cor }}>{e.pctReal}%</div>
                  <Bar pct={e.pctReal} cor={cor} h={5} />
                </td>
                <td style={{ padding: "10px 12px" }}>
                  <div style={{ position: "relative", height: 32 }}>
                    {prev && (
                      <div
                        style={{
                          position: "absolute",
                          top: 2,
                          height: 11,
                          left: `${prev.left}%`,
                          width: `${prev.width}%`,
                          background: "#B0BEC5",
                          borderRadius: 3,
                          opacity: 0.6,
                        }}
                      />
                    )}
                    {real && (
                      <div
                        style={{
                          position: "absolute",
                          top: 17,
                          height: 11,
                          left: `${real.left}%`,
                          width: `${real.width}%`,
                          background: cor,
                          borderRadius: 3,
                        }}
                      />
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

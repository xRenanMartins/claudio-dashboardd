import { alertasVistorias14d } from "@/domain/selectors/filters";
import { GestaoDocumentos } from "@/features/documents/GestaoDocumentos";
import { Gantt } from "@/features/gantt/Gantt";
import {
  selectComprasFilt,
  selectDesReal,
  selectLancFilt,
  selectObrasFilt,
  selectPaginaAtual,
  selectRecReal,
  useConstructionStore,
} from "@/store/constructionStore";
import { CATS_MAT, STATUS_OBRA } from "@/shared/constants/catalogs";
import { diffDays, hojeISO } from "@/shared/lib/dates";
import { formatCurrencyBRL as fmtR, formatDateBR as fmtD } from "@/shared/lib/format";
import { colors as C } from "@/shared/theme/colors";
import { Badge, Bar, Btn, Kpi, Tbl, inpStyle } from "@/shared/ui/Primitives";
import type { MenuId, SubPageId } from "@/types/domain";
import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

export function PageRouter() {
  const p = useConstructionStore(selectPaginaAtual) as SubPageId | MenuId;

  if (p === "dashboard") return <DashboardView />;
  if (p === "lista") return <ListaObrasView />;
  if (p === "cronograma") return <CronogramaView />;
  if (p === "vistorias") return <VistoriasView />;
  if (p === "fluxo") return <FluxoView />;
  if (p === "contasrec") return <ContasRecView />;
  if (p === "contaspag") return <ContasPagView />;
  if (p === "projecao") return <ProjecaoView />;
  if (p === "lancamentos") return <ComprasLancamentosView />;
  if (p === "centrocusto") return <CentroCustoView />;
  if (p === "fornecedores" || p === "forn_comp") return <FornecedoresCardsView />;
  if (p === "clientes") return <ClientesCardsView />;
  if (p === "documentos") return <DocumentosTabView />;
  if (p === "funcionarios") return <FuncionariosTableView />;
  return <DashboardView />;
}

function DashboardView() {
  const obras = useConstructionStore((s) => s.obras);
  const compras = useConstructionStore((s) => s.compras);
  const clientes = useConstructionStore((s) => s.clientes);
  const documentos = useConstructionStore((s) => s.documentos);
  const pastas = useConstructionStore((s) => s.pastas);
  const setMObDet = useConstructionStore((s) => s.setMObDet);
  const clienteNome = useConstructionStore((s) => s.clienteNome);
  const recReal = useConstructionStore(selectRecReal);
  const desReal = useConstructionStore(selectDesReal);
  const alertasVist = useMemo(() => alertasVistorias14d(obras), [obras]);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 12, marginBottom: 20 }}>
        <Kpi label="Saldo Realizado" value={fmtR(recReal - desReal)} cor={recReal - desReal >= 0 ? C.green : C.red} icon="💰" />
        <Kpi label="Obras Ativas" value={obras.filter((o) => o.status === "Em andamento").length} cor={C.teal} icon="🏗️" />
        <Kpi label="Alertas Caixa" value={alertasVist.length} cor={alertasVist.length ? C.red : C.gray} icon="⚠️" />
        <Kpi label="Clientes" value={clientes.length} cor={C.blue} icon="👤" />
        <Kpi label="Documentos" value={documentos.length} cor={C.purple} icon="📂" sub={`${pastas.length} pastas`} />
      </div>
      {alertasVist.length > 0 && (
        <div style={{ background: C.redLt, border: "1px solid #FFCDD2", borderRadius: 10, padding: "12px 18px", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.red, marginBottom: 8 }}>⚠️ Vistorias nos próximos 14 dias</div>
          {alertasVist.map((v, i) => {
            const o = obras.find((ob) => ob.vistorias?.some((x) => x.id === v.id));
            return (
              <div key={i} style={{ fontSize: 12.5, color: C.red, padding: "4px 0", borderBottom: "1px solid #FFCDD2" }}>
                📅 {fmtD(v.dataLib)} — <b>{v.nome}</b> · {o?.nome || ""} · {fmtR(v.valorLib)}
              </div>
            );
          })}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
        {obras.map((o) => {
          const lib = o.vistorias?.filter((v) => v.recebido).reduce((a, v) => a + (+v.valorLib || 0), 0) || 0;
          const pctLib = o.financCaixa ? (lib / +o.financCaixa) * 100 : 0;
          const gs = compras.filter((c) => c.obraId === o.id && c.pago).reduce((a, c) => a + (+c.total || 0), 0);
          return (
            <button
              key={o.id}
              type="button"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                overflow: "hidden",
                cursor: "pointer",
                padding: 0,
                textAlign: "left",
                font: "inherit",
                color: "inherit",
              }}
              onClick={() => setMObDet(o)}
            >
              <div style={{ background: `linear-gradient(135deg,${C.navy},${C.navy2})`, padding: "12px 14px", color: "#fff" }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{o.nome || clienteNome(o.clienteId)}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>{clienteNome(o.clienteId)}</div>
                <Badge label={o.status || ""} cor={o.status} />
              </div>
              <div style={{ padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: C.text2 }}>Liberado Caixa</span>
                  <span style={{ fontWeight: 700, color: C.green }}>{pctLib.toFixed(0)}%</span>
                </div>
                <Bar pct={pctLib} cor={C.green} h={6} />
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <div style={{ flex: 1, background: C.greenLt, borderRadius: 6, padding: "6px", textAlign: "center" }}>
                    <div style={{ fontSize: 9.5, color: C.green }}>Recebido</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.green }}>{fmtR(lib)}</div>
                  </div>
                  <div style={{ flex: 1, background: C.redLt, borderRadius: 6, padding: "6px", textAlign: "center" }}>
                    <div style={{ fontSize: 9.5, color: C.red }}>Gasto</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.red }}>{fmtR(gs)}</div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ListaObrasView() {
  const { foBusca, setFoBusca, foStatus, setFoStatus, setMObDet, abrirObra, clienteNome } = useConstructionStore(
    useShallow((s) => ({
      foBusca: s.foBusca,
      setFoBusca: s.setFoBusca,
      foStatus: s.foStatus,
      setFoStatus: s.setFoStatus,
      setMObDet: s.setMObDet,
      abrirObra: s.abrirObra,
      clienteNome: s.clienteNome,
    }))
  );
  const obrasFilt = useConstructionStore(useShallow(selectObrasFilt));
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <input
          value={foBusca}
          onChange={(e) => setFoBusca(e.target.value)}
          placeholder="🔍 Buscar..."
          style={{ ...inpStyle, maxWidth: 220 }}
        />
        <select value={foStatus} onChange={(e) => setFoStatus(e.target.value)} style={{ ...inpStyle, width: "auto" }}>
          <option value="">Todos os status</option>
          {STATUS_OBRA.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
        <Tbl
          cols={["Obra", "Cliente", "Venda", "Caixa", "Status", "Início", "Entrega", "Ações"]}
          empty="Nenhuma obra."
          rows={obrasFilt.map((o) => ({
            key: o.id,
            cells: [
              <div key="n">
                <div style={{ fontWeight: 700, fontSize: 13 }}>{o.nome || "—"}</div>
                <div style={{ fontSize: 11, color: C.text3 }}>{o.endereco?.slice(0, 28)}</div>
              </div>,
              clienteNome(o.clienteId),
              <b key="v">{fmtR(o.valorVenda)}</b>,
              <span key="c" style={{ color: C.blue, fontWeight: 600 }}>
                {fmtR(o.financCaixa)}
              </span>,
              <Badge key="s" label={o.status || ""} cor={o.status} />,
              fmtD(o.dataInicio),
              fmtD(o.dataPrevFim),
              <div key="a" style={{ display: "flex", gap: 4 }}>
                <Btn sm variant="ghost" onClick={() => setMObDet(o)}>
                  👁
                </Btn>
                <Btn sm variant="ghost" onClick={() => abrirObra(o)}>
                  ✏️
                </Btn>
              </div>,
            ],
          }))}
        />
      </div>
    </div>
  );
}

function CronogramaView() {
  const {
    cronObra,
    setCronObra,
    obras,
    etapasCron,
    funcionarios,
    clienteNome,
    fnNome,
    setFEtapa,
    setEditId,
    setMEtapa,
    setMDel,
  } = useConstructionStore(
    useShallow((s) => ({
      cronObra: s.cronObra,
      setCronObra: s.setCronObra,
      obras: s.obras,
      etapasCron: s.etapasCron,
      funcionarios: s.funcionarios,
      clienteNome: s.clienteNome,
      fnNome: s.fnNome,
      setFEtapa: s.setFEtapa,
      setEditId: s.setEditId,
      setMEtapa: s.setMEtapa,
      setMDel: s.setMDel,
    }))
  );
  const etapas = etapasCron.filter((e) => e.obraId === cronObra);
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <select value={cronObra} onChange={(e) => setCronObra(e.target.value)} style={{ ...inpStyle, width: "auto", minWidth: 220 }}>
          {obras.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nome || clienteNome(o.clienteId)}
            </option>
          ))}
        </select>
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden", marginBottom: 14 }}>
        <Gantt etapas={etapas} funcionarios={funcionarios} />
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
        <Tbl
          cols={["Etapa", "Resp.", "Status", "%", "Prev.Início", "Prev.Fim", "Ações"]}
          empty="Nenhuma etapa."
          rows={etapas.map((e) => ({
            key: e.id,
            cells: [
              <b key="n">{e.nome}</b>,
              fnNome(e.resp),
              <Badge key="s" label={e.status} cor={e.status} />,
              <div key="p" style={{ minWidth: 55 }}>
                <b style={{ color: C.blue }}>{e.pctReal}%</b>
                <Bar pct={e.pctReal} cor={C.blue} h={5} />
              </div>,
              fmtD(e.dtPrevIni),
              fmtD(e.dtPrevFim),
              <div key="a" style={{ display: "flex", gap: 4 }}>
                <Btn
                  sm
                  variant="ghost"
                  onClick={() => {
                    setFEtapa({ ...e });
                    setEditId(e.id);
                    setMEtapa(true);
                  }}
                >
                  ✏️
                </Btn>
                <Btn sm variant="danger" onClick={() => setMDel({ tipo: "etapa", id: e.id })}>
                  🗑️
                </Btn>
              </div>,
            ],
          }))}
        />
      </div>
    </div>
  );
}

function VistoriasView() {
  const h = hojeISO();
  const obras = useConstructionStore((s) => s.obras);
  const setObras = useConstructionStore((s) => s.setObras);
  const showToast = useConstructionStore((s) => s.showToast);
  const clienteNome = useConstructionStore((s) => s.clienteNome);
  const alertasVist = useMemo(() => alertasVistorias14d(obras), [obras]);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
        <Kpi
          label="A Liberar"
          value={fmtR(obras.flatMap((o) => o.vistorias || []).filter((v) => !v.recebido).reduce((a, v) => a + (+v.valorLib || 0), 0))}
          cor={C.blue}
          icon="🏦"
        />
        <Kpi
          label="Liberado"
          value={fmtR(obras.flatMap((o) => o.vistorias || []).filter((v) => v.recebido).reduce((a, v) => a + (+v.valorLib || 0), 0))}
          cor={C.green}
          icon="✅"
        />
        <Kpi label="Alerta 14d" value={alertasVist.length} cor={alertasVist.length ? C.red : C.gray} icon="⚠️" />
      </div>
      {obras.map((o) => (
        <div key={o.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, marginBottom: 14, overflow: "hidden" }}>
          <div
            style={{
              background: `linear-gradient(135deg,${C.navy},${C.navy2})`,
              padding: "12px 18px",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{o.nome || clienteNome(o.clienteId)}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Contrato: {o.contratoNum}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>Financiamento</div>
              <div style={{ fontWeight: 700 }}>{fmtR(o.financCaixa)}</div>
            </div>
          </div>
          <Tbl
            cols={["%", "Vistoria", "Valor", "Data Prevista", "Status", "Ação"]}
            rows={(o.vistorias || []).map((v) => {
              const dias = v.dataLib && !v.recebido ? diffDays(h, v.dataLib) : null;
              const alerta = dias !== null && dias >= 0 && dias < 14;
              return {
                key: `${o.id}-${v.id}`,
                cells: [
                  <span key="p" style={{ fontWeight: 700, color: C.blue }}>
                    {v.pct}%
                  </span>,
                  <span key="n" style={{ fontWeight: 600 }}>
                    {v.nome}
                  </span>,
                  <span key="v" style={{ fontWeight: 700, color: v.recebido ? C.green : C.amber }}>
                    {fmtR(v.valorLib)}
                  </span>,
                  <span key="d" style={{ color: alerta ? C.red : C.text2, fontWeight: alerta ? 700 : 400 }}>
                    {fmtD(v.dataLib)}
                    {alerta ? ` ⚠️${dias}d` : ""}
                  </span>,
                  <Badge key="s" label={v.recebido ? "✅ Recebido" : "⏳ Pendente"} cor={v.recebido ? "recebido" : "previsto"} />,
                  !v.recebido ? (
                    <Btn
                      key="a"
                      sm
                      variant="success"
                      onClick={() =>
                        void (async () => {
                          await setObras((p) =>
                            p.map((ob) =>
                              ob.id === o.id
                                ? {
                                    ...ob,
                                    vistorias: ob.vistorias?.map((x) =>
                                      x.id === v.id ? { ...x, recebido: true } : x
                                    ),
                                  }
                                : ob
                            )
                          );
                          showToast("Marcado recebido!");
                        })()
                      }
                    >
                      ✅
                    </Btn>
                  ) : (
                    <span key="e" />
                  ),
                ],
              };
            })}
          />
        </div>
      ))}
    </div>
  );
}

function FluxoView() {
  const {
    ffTipo,
    setFfTipo,
    ffStatus,
    setFfStatus,
    ffObra,
    setFfObra,
    ffPeriodo,
    setFfPeriodo,
    obras,
    obraNome,
    abrirLanc,
    setMDel,
    clienteNome,
  } = useConstructionStore(
    useShallow((s) => ({
      ffTipo: s.ffTipo,
      setFfTipo: s.setFfTipo,
      ffStatus: s.ffStatus,
      setFfStatus: s.setFfStatus,
      ffObra: s.ffObra,
      setFfObra: s.setFfObra,
      ffPeriodo: s.ffPeriodo,
      setFfPeriodo: s.setFfPeriodo,
      obras: s.obras,
      obraNome: s.obraNome,
      abrirLanc: s.abrirLanc,
      setMDel: s.setMDel,
      clienteNome: s.clienteNome,
    }))
  );
  const lancFilt = useConstructionStore(useShallow(selectLancFilt));
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <select value={ffTipo} onChange={(e) => setFfTipo(e.target.value)} style={{ ...inpStyle, width: "auto" }}>
          <option value="">Rec+Des</option>
          <option value="receita">⬆️ Receita</option>
          <option value="despesa">⬇️ Despesa</option>
        </select>
        <select value={ffStatus} onChange={(e) => setFfStatus(e.target.value)} style={{ ...inpStyle, width: "auto" }}>
          <option value="">Todos</option>
          {["recebido", "pago", "previsto", "cancelado"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select value={ffObra} onChange={(e) => setFfObra(e.target.value)} style={{ ...inpStyle, width: "auto", minWidth: 150 }}>
          <option value="">Todas obras</option>
          {obras.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nome || clienteNome(o.clienteId)}
            </option>
          ))}
        </select>
        <select value={ffPeriodo} onChange={(e) => setFfPeriodo(e.target.value)} style={{ ...inpStyle, width: "auto" }}>
          <option value="todos">Todos</option>
          <option value="semana">7 dias</option>
          <option value="mes">30 dias</option>
          <option value="long">Longo prazo</option>
          <option value="vencidos">⚠️ Vencidos</option>
        </select>
        {(ffTipo || ffStatus || ffObra || ffPeriodo !== "todos") && (
          <button
            type="button"
            onClick={() => {
              setFfTipo("");
              setFfStatus("");
              setFfObra("");
              setFfPeriodo("todos");
            }}
            style={{
              padding: "6px 12px",
              borderRadius: 7,
              border: `1.5px solid ${C.border}`,
              background: "#fff",
              color: C.red,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        )}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
        {(
          [
            ["Entradas", lancFilt.filter((l) => l.tipo === "receita").reduce((a, l) => a + (+l.valor || 0), 0), C.green],
            ["Saídas", lancFilt.filter((l) => l.tipo === "despesa").reduce((a, l) => a + (+l.valor || 0), 0), C.red],
            [
              "Saldo",
              lancFilt.filter((l) => l.tipo === "receita").reduce((a, l) => a + (+l.valor || 0), 0) -
                lancFilt.filter((l) => l.tipo === "despesa").reduce((a, l) => a + (+l.valor || 0), 0),
              C.blue,
            ],
            ["Previstos", lancFilt.filter((l) => l.status === "previsto").reduce((a, l) => a + (+l.valor || 0), 0), C.purple],
          ] as const
        ).map(([l, v, c]) => (
          <div key={l} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
            <div style={{ fontSize: 10, color: C.text3, fontWeight: 700, textTransform: "uppercase" }}>{l}</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: c, marginTop: 4 }}>{fmtR(v)}</div>
          </div>
        ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
        <Tbl
          cols={["Data", "Tipo", "Descrição", "Obra", "Valor", "Status", "Ações"]}
          empty="Nenhum lançamento."
          rows={[...lancFilt]
            .sort((a, b) => a.data.localeCompare(b.data))
            .map((l) => ({
              key: l.id,
              cells: [
                <span key="d" style={{ fontSize: 12, color: C.text2, whiteSpace: "nowrap" }}>
                  {fmtD(l.data)}
                </span>,
                <Badge key="t" label={l.tipo} cor={l.tipo} />,
                <b key="x" style={{ fontSize: 12.5 }}>
                  {l.desc}
                </b>,
                <span key="o" style={{ fontSize: 11.5, color: C.text2 }}>
                  {obraNome(l.obraId)}
                </span>,
                <span key="v" style={{ fontWeight: 700, color: l.tipo === "receita" ? C.green : C.red }}>
                  {l.tipo === "receita" ? "+" : "-"}
                  {fmtR(l.valor)}
                </span>,
                <Badge key="s" label={l.status} cor={l.status} />,
                <div key="a" style={{ display: "flex", gap: 4 }}>
                  <Btn sm variant="ghost" onClick={() => abrirLanc(l, l.tipo)}>
                    ✏️
                  </Btn>
                  <Btn sm variant="danger" onClick={() => setMDel({ tipo: "lanc", id: l.id })}>
                    🗑️
                  </Btn>
                </div>,
              ],
            }))}
        />
      </div>
    </div>
  );
}

function ContasRecView() {
  const lancamentos = useConstructionStore((s) => s.lancamentos);
  const obras = useConstructionStore((s) => s.obras);
  const obraNome = useConstructionStore((s) => s.obraNome);
  const abrirLanc = useConstructionStore((s) => s.abrirLanc);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 14 }}>
        <Kpi
          label="A Receber"
          value={fmtR(lancamentos.filter((l) => l.tipo === "receita" && l.status === "previsto").reduce((a, l) => a + (+l.valor || 0), 0))}
          cor={C.blue}
          icon="📥"
        />
        <Kpi
          label="Lib. Caixa Pend."
          value={fmtR(obras.flatMap((o) => o.vistorias || []).filter((v) => !v.recebido).reduce((a, v) => a + (+v.valorLib || 0), 0))}
          cor={C.teal}
          icon="🏦"
        />
        <Kpi
          label="Já Recebido"
          value={fmtR(lancamentos.filter((l) => l.tipo === "receita" && l.status === "recebido").reduce((a, l) => a + (+l.valor || 0), 0))}
          cor={C.green}
          icon="✅"
        />
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
        <Tbl
          cols={["Data", "Descrição", "Obra", "Valor", "Status", "Ação"]}
          empty="Nenhum."
          rows={lancamentos
            .filter((l) => l.tipo === "receita")
            .sort((a, b) => a.data.localeCompare(b.data))
            .map((l) => ({
              key: l.id,
              cells: [
                fmtD(l.data),
                <b key="d" style={{ fontSize: 12.5 }}>
                  {l.desc}
                </b>,
                <span key="o" style={{ fontSize: 11.5, color: C.text2 }}>
                  {obraNome(l.obraId)}
                </span>,
                <span key="v" style={{ fontWeight: 700, color: C.green }}>
                  +{fmtR(l.valor)}
                </span>,
                <Badge key="s" label={l.status} cor={l.status} />,
                <Btn key="a" sm variant="ghost" onClick={() => abrirLanc(l, "receita")}>
                  ✏️
                </Btn>,
              ],
            }))}
        />
      </div>
    </div>
  );
}

function ContasPagView() {
  const lancamentos = useConstructionStore((s) => s.lancamentos);
  const compras = useConstructionStore((s) => s.compras);
  const obraNome = useConstructionStore((s) => s.obraNome);
  const abrirLanc = useConstructionStore((s) => s.abrirLanc);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 14 }}>
        <Kpi
          label="A Pagar"
          value={fmtR(lancamentos.filter((l) => l.tipo === "despesa" && l.status === "previsto").reduce((a, l) => a + (+l.valor || 0), 0))}
          cor={C.red}
          icon="📤"
        />
        <Kpi
          label="Compras em Aberto"
          value={fmtR(compras.filter((c) => !c.pago).reduce((a, c) => a + (+c.total || 0), 0))}
          cor={C.amber}
          icon="🛒"
        />
        <Kpi
          label="Já Pago"
          value={fmtR(lancamentos.filter((l) => l.tipo === "despesa" && l.status === "pago").reduce((a, l) => a + (+l.valor || 0), 0))}
          cor={C.green}
          icon="✅"
        />
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
        <Tbl
          cols={["Data", "Descrição", "Obra", "Valor", "Status", "Ação"]}
          empty="Nenhum."
          rows={lancamentos
            .filter((l) => l.tipo === "despesa")
            .sort((a, b) => a.data.localeCompare(b.data))
            .map((l) => ({
              key: l.id,
              cells: [
                fmtD(l.data),
                <b key="d" style={{ fontSize: 12.5 }}>
                  {l.desc}
                </b>,
                <span key="o" style={{ fontSize: 11.5, color: C.text2 }}>
                  {obraNome(l.obraId)}
                </span>,
                <span key="v" style={{ fontWeight: 700, color: C.red }}>
                  -{fmtR(l.valor)}
                </span>,
                <Badge key="s" label={l.status} cor={l.status} />,
                <Btn key="a" sm variant="ghost" onClick={() => abrirLanc(l, "despesa")}>
                  ✏️
                </Btn>,
              ],
            }))}
        />
      </div>
    </div>
  );
}

function ProjecaoView() {
  const lancamentos = useConstructionStore((s) => s.lancamentos);
  const obraNome = useConstructionStore((s) => s.obraNome);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px" }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, color: C.green }}>⬆️ A Receber</div>
        {lancamentos
          .filter((l) => l.tipo === "receita" && l.status === "previsto")
          .sort((a, b) => a.data.localeCompare(b.data))
          .map((l) => (
            <div
              key={l.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "7px 0",
                borderBottom: `1px solid ${C.surf}`,
                fontSize: 12.5,
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{l.desc.slice(0, 34)}</div>
                <div style={{ fontSize: 11, color: C.text3 }}>
                  {fmtD(l.data)} · {obraNome(l.obraId)}
                </div>
              </div>
              <span style={{ fontWeight: 700, color: C.green }}>+{fmtR(l.valor)}</span>
            </div>
          ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px" }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, color: C.red }}>⬇️ A Pagar</div>
        {lancamentos
          .filter((l) => l.tipo === "despesa" && l.status === "previsto")
          .sort((a, b) => a.data.localeCompare(b.data))
          .map((l) => (
            <div
              key={l.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "7px 0",
                borderBottom: `1px solid ${C.surf}`,
                fontSize: 12.5,
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{l.desc.slice(0, 34)}</div>
                <div style={{ fontSize: 11, color: C.text3 }}>
                  {fmtD(l.data)} · {obraNome(l.obraId)}
                </div>
              </div>
              <span style={{ fontWeight: 700, color: C.red }}>-{fmtR(l.valor)}</span>
            </div>
          ))}
      </div>
    </div>
  );
}

function ComprasLancamentosView() {
  const {
    fcBusca,
    setFcBusca,
    fcObra,
    setFcObra,
    fcCat,
    setFcCat,
    fcPago,
    setFcPago,
    obras,
    obraNome,
    setFCompra,
    setEditId,
    setMCompra,
    setMDel,
    clienteNome,
  } = useConstructionStore(
    useShallow((s) => ({
      fcBusca: s.fcBusca,
      setFcBusca: s.setFcBusca,
      fcObra: s.fcObra,
      setFcObra: s.setFcObra,
      fcCat: s.fcCat,
      setFcCat: s.setFcCat,
      fcPago: s.fcPago,
      setFcPago: s.setFcPago,
      obras: s.obras,
      obraNome: s.obraNome,
      setFCompra: s.setFCompra,
      setEditId: s.setEditId,
      setMCompra: s.setMCompra,
      setMDel: s.setMDel,
      clienteNome: s.clienteNome,
    }))
  );
  const comprasFilt = useConstructionStore(useShallow(selectComprasFilt));
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        <input value={fcBusca} onChange={(e) => setFcBusca(e.target.value)} placeholder="🔍 Buscar..." style={{ ...inpStyle, maxWidth: 180 }} />
        <select value={fcObra} onChange={(e) => setFcObra(e.target.value)} style={{ ...inpStyle, width: "auto", minWidth: 150 }}>
          <option value="">Todas obras</option>
          {obras.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nome || clienteNome(o.clienteId)}
            </option>
          ))}
        </select>
        <select value={fcCat} onChange={(e) => setFcCat(e.target.value)} style={{ ...inpStyle, width: "auto" }}>
          <option value="">Todas cats.</option>
          {CATS_MAT.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select value={fcPago} onChange={(e) => setFcPago(e.target.value)} style={{ ...inpStyle, width: "auto" }}>
          <option value="">Todos</option>
          <option value="pago">✅ Pago</option>
          <option value="aberto">⏳ Aberto</option>
        </select>
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
        <Tbl
          cols={["Data", "Descrição", "Obra", "Cat.", "Total", "Pago", "NF", "Ações"]}
          empty="Nenhuma compra."
          rows={comprasFilt.map((c) => ({
            key: c.id,
            cells: [
              <span key="d" style={{ fontSize: 12, color: C.text2, whiteSpace: "nowrap" }}>
                {fmtD(c.data)}
              </span>,
              <b key="x" style={{ fontSize: 12.5 }}>
                {c.desc}
              </b>,
              <span key="o" style={{ fontSize: 11.5 }}>
                {obraNome(c.obraId)}
              </span>,
              <span key="c" style={{ fontSize: 11, background: C.amberLt, color: C.amber, padding: "2px 8px", borderRadius: 99, fontWeight: 700 }}>
                {c.cat}
              </span>,
              <span key="t" style={{ fontWeight: 700, color: C.amber }}>
                {fmtR(c.total)}
              </span>,
              <Badge key="p" label={c.pago ? "✅ Pago" : "⏳ Aberto"} cor={c.pago ? "pago" : "previsto"} />,
              <span key="n" style={{ fontSize: 11.5, color: C.text3 }}>
                {c.nf || "—"}
              </span>,
              <div key="a" style={{ display: "flex", gap: 4 }}>
                <Btn
                  sm
                  variant="ghost"
                  onClick={() => {
                    setFCompra({ ...c });
                    setEditId(c.id);
                    setMCompra(true);
                  }}
                >
                  ✏️
                </Btn>
                <Btn sm variant="danger" onClick={() => setMDel({ tipo: "compra", id: c.id })}>
                  🗑️
                </Btn>
              </div>,
            ],
          }))}
        />
      </div>
    </div>
  );
}

function CentroCustoView() {
  const obras = useConstructionStore((s) => s.obras);
  const compras = useConstructionStore((s) => s.compras);
  const clienteNome = useConstructionStore((s) => s.clienteNome);
  const totalCompras = compras.reduce((a, c) => a + (+c.total || 0), 0);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px" }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>🏗️ Por Obra</div>
          {obras.map((o) => {
            const tot = compras.filter((c) => c.obraId === o.id).reduce((a, c) => a + (+c.total || 0), 0);
            const pg = compras.filter((c) => c.obraId === o.id && c.pago).reduce((a, c) => a + (+c.total || 0), 0);
            if (!tot) return null;
            return (
              <div key={o.id} style={{ marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${C.surf}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{o.nome || clienteNome(o.clienteId)}</div>
                  <div style={{ fontWeight: 700, color: C.amber }}>{fmtR(tot)}</div>
                </div>
                <Bar pct={tot ? (pg / tot) * 100 : 0} cor={C.green} />
              </div>
            );
          })}
        </div>
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px" }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>📦 Por Categoria</div>
          {Object.entries(
            compras.reduce<Record<string, number>>((acc, c) => {
              acc[c.cat] = (acc[c.cat] || 0) + (+c.total || 0);
              return acc;
            }, {})
          )
            .sort((a, b) => b[1] - a[1])
            .map(([cat, val]) => (
              <div key={cat} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 3 }}>
                  <span style={{ fontWeight: 600 }}>{cat}</span>
                  <span style={{ color: C.amber, fontWeight: 700 }}>{fmtR(val)}</span>
                </div>
                <Bar pct={totalCompras ? (val / totalCompras) * 100 : 0} cor={C.amber} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function FornecedoresCardsView() {
  const fornecedores = useConstructionStore((s) => s.fornecedores);
  const compras = useConstructionStore((s) => s.compras);
  const setFFornecedor = useConstructionStore((s) => s.setFFornecedor);
  const setEditId = useConstructionStore((s) => s.setEditId);
  const setMFornecedor = useConstructionStore((s) => s.setMFornecedor);
  const setMDel = useConstructionStore((s) => s.setMDel);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 14 }}>
      {fornecedores.map((f) => {
        const gasto = compras.filter((c) => c.fornId === f.id).reduce((a, c) => a + (+c.total || 0), 0);
        return (
          <div key={f.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ background: `linear-gradient(135deg,${C.navy},${C.navy2})`, padding: "12px 14px", color: "#fff" }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{f.nome}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)" }}>{f.cat}</div>
            </div>
            <div style={{ padding: "12px 14px" }}>
              {(
                [
                  ["👤", f.contato],
                  ["📱", f.tel],
                  ["📧", f.email],
                ] as const
              ).map(([ic, v]) =>
                v ? (
                  <div key={ic} style={{ fontSize: 12.5, padding: "3px 0", borderBottom: `1px solid ${C.surf}`, display: "flex", gap: 6 }}>
                    <span>{ic}</span>
                    <span style={{ color: C.text2 }}>{v}</span>
                  </div>
                ) : null
              )}
              <div style={{ marginTop: 10, background: C.amberLt, borderRadius: 7, padding: "7px 10px", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: C.amber, fontWeight: 600 }}>💰 Total gasto</span>
                <span style={{ fontWeight: 700, color: C.amber }}>{fmtR(gasto)}</span>
              </div>
            </div>
            <div style={{ padding: "8px 14px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <Btn
                sm
                variant="ghost"
                onClick={() => {
                  setFFornecedor({ ...f });
                  setEditId(f.id);
                  setMFornecedor(true);
                }}
              >
                ✏️
              </Btn>
              <Btn sm variant="danger" onClick={() => setMDel({ tipo: "forn", id: f.id })}>
                🗑️
              </Btn>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ClientesCardsView() {
  const {
    clientes,
    obras,
    documentos,
    pastas,
    setMClDet,
    setClienteDetAba,
    setFCliente,
    setEditId,
    setMCliente,
    setMDel,
  } = useConstructionStore(
    useShallow((s) => ({
      clientes: s.clientes,
      obras: s.obras,
      documentos: s.documentos,
      pastas: s.pastas,
      setMClDet: s.setMClDet,
      setClienteDetAba: s.setClienteDetAba,
      setFCliente: s.setFCliente,
      setEditId: s.setEditId,
      setMCliente: s.setMCliente,
      setMDel: s.setMDel,
    }))
  );
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
        {clientes.map((cl) => {
          const qtdDocs = documentos.filter((d) => d.clienteId === cl.id).length;
          const qtdPastas = pastas.filter((p) => p.clienteId === cl.id).length;
          const qtdObras = obras.filter((o) => o.clienteId === cl.id).length;
          return (
            <div key={cl.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(13,27,42,.07)" }}>
              <div style={{ background: `linear-gradient(135deg,${C.navy},${C.navy2})`, padding: "14px 16px", color: "#fff" }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{cl.nome}</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,.5)", marginTop: 2 }}>{cl.cidade ? `${cl.cidade}/${cl.uf}` : cl.email || cl.tel || ""}</div>
              </div>
              <div style={{ padding: "12px 16px" }}>
                {(
                  [
                    ["👤", cl.cpf],
                    ["📱", cl.tel],
                    ["📧", cl.email],
                  ] as const
                ).map(([ic, v]) =>
                  v ? (
                    <div key={ic} style={{ fontSize: 12.5, padding: "4px 0", borderBottom: `1px solid ${C.surf}`, display: "flex", gap: 6 }}>
                      <span>{ic}</span>
                      <span style={{ color: C.text2 }}>{v}</span>
                    </div>
                  ) : null
                )}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, marginTop: 10 }}>
                  <div style={{ background: C.blueLt, borderRadius: 7, padding: "6px", textAlign: "center" }}>
                    <div style={{ fontSize: 9.5, color: C.blue }}>Obras</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.blue }}>{qtdObras}</div>
                  </div>
                  <div style={{ background: C.purpleLt, borderRadius: 7, padding: "6px", textAlign: "center" }}>
                    <div style={{ fontSize: 9.5, color: C.purple }}>Docs</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.purple }}>{qtdDocs}</div>
                  </div>
                  <div style={{ background: C.amberLt, borderRadius: 7, padding: "6px", textAlign: "center" }}>
                    <div style={{ fontSize: 9.5, color: C.amber }}>Pastas</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.amber }}>{qtdPastas}</div>
                  </div>
                </div>
              </div>
              <div style={{ padding: "10px 16px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 6 }}>
                <Btn
                  sm
                  variant="ghost"
                  full
                  onClick={() => {
                    setMClDet(cl);
                    setClienteDetAba("info");
                  }}
                >
                  👁 Ver
                </Btn>
                <Btn
                  sm
                  variant="ghost"
                  onClick={() => {
                    setMClDet(cl);
                    setClienteDetAba("documentos");
                  }}
                >
                  📂
                </Btn>
                <Btn
                  sm
                  variant="ghost"
                  onClick={() => {
                    setFCliente({ ...cl });
                    setEditId(cl.id);
                    setMCliente(true);
                  }}
                >
                  ✏️
                </Btn>
                <Btn sm variant="danger" onClick={() => setMDel({ tipo: "cliente", id: cl.id })}>
                  🗑️
                </Btn>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DocumentosTabView() {
  const {
    clientes,
    docClienteSel,
    setDocClienteSel,
    documentos,
    pastas,
    setPastas,
    setDocumentos,
  } = useConstructionStore(
    useShallow((s) => ({
      clientes: s.clientes,
      docClienteSel: s.docClienteSel,
      setDocClienteSel: s.setDocClienteSel,
      documentos: s.documentos,
      pastas: s.pastas,
      setPastas: s.setPastas,
      setDocumentos: s.setDocumentos,
    }))
  );
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>📂 Documentos por Cliente</div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", flex: 1 }}>
          {clientes.map((cl) => {
            const qtd = documentos.filter((d) => d.clienteId === cl.id).length;
            return (
              <button
                key={cl.id}
                type="button"
                onClick={() => setDocClienteSel(cl.id)}
                style={{
                  flexShrink: 0,
                  padding: "7px 14px",
                  borderRadius: 20,
                  border: `2px solid ${docClienteSel === cl.id ? C.blue : C.border}`,
                  background: docClienteSel === cl.id ? C.blueLt : "#fff",
                  color: docClienteSel === cl.id ? C.blue : C.text2,
                  fontWeight: docClienteSel === cl.id ? 700 : 400,
                  fontSize: 12.5,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {cl.nome}{" "}
                {qtd > 0 && (
                  <span
                    style={{
                      background: C.purpleLt,
                      color: C.purple,
                      borderRadius: 99,
                      padding: "1px 7px",
                      fontSize: 11,
                      fontWeight: 700,
                      marginLeft: 4,
                    }}
                  >
                    {qtd}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {docClienteSel && (
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px" }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <span>📂</span> {clientes.find((c) => c.id === docClienteSel)?.nome}
            <span style={{ fontSize: 12, color: C.text3, fontWeight: 400 }}>
              — {documentos.filter((d) => d.clienteId === docClienteSel).length} documento
              {documentos.filter((d) => d.clienteId === docClienteSel).length !== 1 ? "s" : ""}
            </span>
          </div>
          <GestaoDocumentos
            clienteId={docClienteSel}
            pastas={pastas}
            setPastas={setPastas}
            documentos={documentos}
            setDocumentos={setDocumentos}
          />
        </div>
      )}
    </div>
  );
}

function FuncionariosTableView() {
  const funcionarios = useConstructionStore((s) => s.funcionarios);
  const setFFuncionario = useConstructionStore((s) => s.setFFuncionario);
  const setEditId = useConstructionStore((s) => s.setEditId);
  const setMFuncionario = useConstructionStore((s) => s.setMFuncionario);
  const setMDel = useConstructionStore((s) => s.setMDel);
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10 }}>
      <Tbl
        cols={["Nome", "Cargo", "Equipe", "Telefone", "Status", "Ações"]}
        empty="Nenhum funcionário."
        rows={funcionarios.map((f) => ({
          key: f.id,
          cells: [
            <b key="n">{f.nome}</b>,
            f.cargo || "",
            f.equipe || "",
            f.tel || "",
            <Badge key="s" label={f.status || ""} cor={f.status === "Ativo" ? "recebido" : "cancelado"} />,
            <div key="a" style={{ display: "flex", gap: 4 }}>
              <Btn
                sm
                variant="ghost"
                onClick={() => {
                  setFFuncionario({ ...f });
                  setEditId(f.id);
                  setMFuncionario(true);
                }}
              >
                ✏️
              </Btn>
              <Btn sm variant="danger" onClick={() => setMDel({ tipo: "func", id: f.id })}>
                🗑️
              </Btn>
            </div>,
          ],
        }))}
      />
    </div>
  );
}

import { MENU } from "@/app/menu";
import { PageRouter } from "@/app/PageRouter";
import { selectAlertasVist, selectPaginaAtual, useConstructionStore } from "@/store/constructionStore";
import { CATS_MAT } from "@/shared/constants/catalogs";
import { colors as C } from "@/shared/theme/colors";
import { Btn, Toast } from "@/shared/ui/Primitives";
import type { MenuId } from "@/types/domain";
import { useCallback } from "react";
import { useShallow } from "zustand/react/shallow";

export function AppShell() {
  const alertasCount = useConstructionStore((s) => selectAlertasVist(s).length);

  const {
    menu,
    sub,
    sideOpen,
    setSideOpen,
    expandedMenu,
    setExpandedMenu,
    toast,
    paginaAtual,
    navTo,
    abrirObra,
    abrirEtapa,
    abrirCompra,
    abrirLanc,
    setEditId,
    setFCliente,
    setMCliente,
    setFFuncionario,
    setMFuncionario,
    setFFornecedor,
    setMFornecedor,
  } = useConstructionStore(
    useShallow((s) => ({
      menu: s.menu,
      sub: s.sub,
      sideOpen: s.sideOpen,
      setSideOpen: s.setSideOpen,
      expandedMenu: s.expandedMenu,
      setExpandedMenu: s.setExpandedMenu,
      toast: s.toast,
      paginaAtual: selectPaginaAtual(s),
      navTo: s.navTo,
      abrirObra: s.abrirObra,
      abrirEtapa: s.abrirEtapa,
      abrirCompra: s.abrirCompra,
      abrirLanc: s.abrirLanc,
      setEditId: s.setEditId,
      setFCliente: s.setFCliente,
      setMCliente: s.setMCliente,
      setFFuncionario: s.setFFuncionario,
      setMFuncionario: s.setMFuncionario,
      setFFornecedor: s.setFFornecedor,
      setMFornecedor: s.setMFornecedor,
    }))
  );

  const dismissToast = useCallback(() => useConstructionStore.getState().setToast(""), []);

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui,sans-serif", color: C.text, overflow: "hidden" }}>
      {toast ? <Toast msg={toast} onHide={dismissToast} /> : null}

      <div
        style={{
          width: sideOpen ? 220 : 56,
          background: C.navy,
          display: "flex",
          flexDirection: "column",
          transition: "width .25s",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "16px 14px",
            borderBottom: "1px solid rgba(255,255,255,.1)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            minHeight: 56,
          }}
        >
          <span style={{ fontSize: 22, flexShrink: 0 }}>🏗️</span>
          {sideOpen && (
            <span style={{ fontWeight: 700, fontSize: 16, color: "#fff", whiteSpace: "nowrap" }}>
              Constro<span style={{ color: "#00BCD4" }}>Max</span>
            </span>
          )}
        </div>
        {sideOpen && (
          <div
            style={{
              padding: "5px 14px",
              fontSize: 10,
              color: "rgba(255,255,255,.25)",
              borderBottom: "1px solid rgba(255,255,255,.05)",
            }}
          >
            💾 Dados salvos automaticamente
          </div>
        )}
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          {MENU.map((m) => (
            <div key={m.id}>
              <button
                type="button"
                onClick={() => {
                  if (m.subs) setExpandedMenu((p) => ({ ...p, [m.id]: !p[m.id] }));
                  else navTo(m.id as MenuId, "");
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 14px",
                  cursor: "pointer",
                  borderRadius: 8,
                  margin: "1px 6px",
                  width: "calc(100% - 12px)",
                  border: "none",
                  background: menu === m.id && !m.subs ? "rgba(255,255,255,.12)" : "transparent",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    menu === m.id && !m.subs ? "rgba(255,255,255,.12)" : "transparent";
                }}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>{m.icon}</span>
                {sideOpen && (
                  <>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: menu === m.id ? "#fff" : "rgba(255,255,255,.75)",
                        flex: 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {m.label}
                    </span>
                    {m.subs && (
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,.4)" }}>
                        {expandedMenu[m.id] ? "▾" : "▸"}
                      </span>
                    )}
                  </>
                )}
              </button>
              {sideOpen &&
                m.subs &&
                expandedMenu[m.id] &&
                m.subs.map((subItem) => (
                  <button
                    key={subItem.id}
                    type="button"
                    onClick={() => navTo(m.id as MenuId, subItem.id)}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "8px 14px 8px 42px",
                      cursor: "pointer",
                      fontSize: 12.5,
                      color: paginaAtual === subItem.id ? "#00BCD4" : "rgba(255,255,255,.6)",
                      fontWeight: paginaAtual === subItem.id ? 700 : 400,
                      borderLeft: paginaAtual === subItem.id ? "3px solid #00BCD4" : "3px solid transparent",
                      border: "none",
                      borderRight: "none",
                      borderTop: "none",
                      borderBottom: "none",
                      background: "transparent",
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color =
                        paginaAtual === subItem.id ? "#00BCD4" : "rgba(255,255,255,.6)";
                    }}
                  >
                    {subItem.label}
                  </button>
                ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSideOpen((p) => !p)}
          style={{
            background: "rgba(255,255,255,.07)",
            border: "none",
            color: "rgba(255,255,255,.5)",
            padding: "12px",
            cursor: "pointer",
            fontSize: 16,
            textAlign: "center",
          }}
        >
          {sideOpen ? "◀" : "▶"}
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", background: C.surf }}>
        <div
          style={{
            background: C.card,
            borderBottom: `1px solid ${C.border}`,
            padding: "0 24px",
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            zIndex: 100,
            boxShadow: "0 1px 6px rgba(13,27,42,.07)",
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700 }}>
            {MENU.find((m) => m.id === menu)?.icon} {MENU.find((m) => m.id === menu)?.label}
            {sub && (
              <span style={{ color: C.text3, fontWeight: 400 }}>
                {" "}
                / {MENU.find((m) => m.id === menu)?.subs?.find((x) => x.id === sub)?.label}
              </span>
            )}
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {alertasCount > 0 && (
              <button
                type="button"
                onClick={() => navTo("obras", "vistorias")}
                style={{
                  background: C.redLt,
                  color: C.red,
                  padding: "4px 10px",
                  borderRadius: 99,
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  border: "none",
                }}
              >
                ⚠️ {alertasCount} vistoria{alertasCount > 1 ? "s" : ""}
              </button>
            )}
            {(paginaAtual === "fluxo" || paginaAtual === "contasrec" || paginaAtual === "contaspag") && (
              <>
                <Btn variant="success" sm onClick={() => abrirLanc(null, "receita")}>
                  + Receita
                </Btn>
                <Btn variant="amber" sm onClick={() => abrirLanc(null, "despesa")}>
                  + Despesa
                </Btn>
              </>
            )}
            {paginaAtual === "lista" && (
              <Btn sm onClick={() => abrirObra()}>
                + Obra
              </Btn>
            )}
            {paginaAtual === "cronograma" && (
              <Btn sm onClick={() => abrirEtapa()}>
                + Etapa
              </Btn>
            )}
            {paginaAtual === "lancamentos" && (
              <Btn sm onClick={() => abrirCompra()}>
                + Compra
              </Btn>
            )}
            {paginaAtual === "clientes" && (
              <Btn
                sm
                onClick={() => {
                  setEditId(null);
                  setFCliente({ nome: "", cpf: "", tel: "", email: "", cidade: "", uf: "", obs: "" });
                  setMCliente(true);
                }}
              >
                + Cliente
              </Btn>
            )}
            {paginaAtual === "funcionarios" && (
              <Btn
                sm
                onClick={() => {
                  setEditId(null);
                  setFFuncionario({ nome: "", cargo: "", tel: "", equipe: "", status: "Ativo" });
                  setMFuncionario(true);
                }}
              >
                + Funcionário
              </Btn>
            )}
            {(paginaAtual === "fornecedores" || paginaAtual === "forn_comp") && (
              <Btn
                sm
                onClick={() => {
                  setEditId(null);
                  setFFornecedor({
                    nome: "",
                    contato: "",
                    tel: "",
                    email: "",
                    cnpj: "",
                    cat: CATS_MAT[0],
                    cidade: "",
                    uf: "",
                    obs: "",
                  });
                  setMFornecedor(true);
                }}
              >
                + Fornecedor
              </Btn>
            )}
          </div>
        </div>

        <div style={{ padding: 22 }}>
          <PageRouter />
        </div>
      </div>
    </div>
  );
}

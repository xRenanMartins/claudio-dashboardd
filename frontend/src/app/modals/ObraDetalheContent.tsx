import { useConstructionStore } from "@/store/constructionStore";
import { hojeISO } from "@/shared/lib/dates";
import { formatCurrencyBRL, formatDateBR } from "@/shared/lib/format";
import { createId } from "@/shared/lib/id";
import { colors as C } from "@/shared/theme/colors";
import { Btn, G, Modal, SecTit, inpStyle } from "@/shared/ui/Primitives";
import type { Obra } from "@/types/domain";
import { useState } from "react";

/**
 * Modal de detalhe da obra com campo de anotação em componente filho
 * (hooks válidos — o código legado usava `useState` dentro de uma IIFE no JSX).
 */
export function ObraDetalheModal({ open, obraResumo, onClose }: { open: boolean; obraResumo: Obra | null; onClose: () => void }) {
  const obras = useConstructionStore((s) => s.obras);
  const clienteNome = useConstructionStore((s) => s.clienteNome);
  if (!obraResumo) return null;
  const obra = obras.find((x) => x.id === obraResumo.id) ?? obraResumo;

  return (
    <Modal
      open={open}
      onClose={onClose}
      xl
      title={`🏗️ ${obra.nome || clienteNome(obra.clienteId)}`}
      footer={
        <>
          <Btn variant="secondary" onClick={onClose}>
            Fechar
          </Btn>
          <ObraDetalheEditButton obra={obra} onClose={onClose} />
        </>
      }
    >
      <ObraDetalheInner obra={obra} />
    </Modal>
  );
}

function ObraDetalheEditButton({ obra, onClose }: { obra: Obra; onClose: () => void }) {
  const abrirObra = useConstructionStore((s) => s.abrirObra);
  return (
    <Btn
      variant="ghost"
      onClick={() => {
        abrirObra(obra);
        onClose();
      }}
    >
      ✏️ Editar
    </Btn>
  );
}

function ObraDetalheInner({ obra }: { obra: Obra }) {
  const setObras = useConstructionStore((s) => s.setObras);
  const setMObDet = useConstructionStore((s) => s.setMObDet);
  const showToast = useConstructionStore((s) => s.showToast);
  const [notaT, setNotaT] = useState("");

  const addNota = async () => {
    if (!notaT.trim()) return;
    const nova = { id: createId(), data: hojeISO(), autor: "Você", texto: notaT };
    await setObras((p) =>
      p.map((ob) =>
        ob.id === obra.id ? { ...ob, notas: [...(ob.notas || []), nova] } : ob
      )
    );
    setMObDet((p) => (p ? { ...p, notas: [...(p.notas || []), nova] } : p));
    setNotaT("");
    showToast("Anotação salva!");
  };

  return (
    <div>
      <G cols={4}>
        {(
          [
            ["Valor Venda", formatCurrencyBRL(obra.valorVenda), C.text],
            ["Financ. Caixa", formatCurrencyBRL(obra.financCaixa), C.blue],
            ["Lote", formatCurrencyBRL(obra.lote), C.amber],
            ["Status", obra.status || "", C.blue],
          ] as const
        ).map(([l, v, c]) => (
          <div key={l} style={{ background: C.surf, borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, color: C.text3 }}>{l}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: c }}>{v}</div>
          </div>
        ))}
      </G>
      <SecTit icon="🏗️" mt={14}>
        Vistorias
      </SecTit>
      {(obra.vistorias || []).map((v) => (
        <div
          key={v.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "7px 0",
            borderBottom: `1px solid ${C.surf}`,
            fontSize: 12.5,
          }}
        >
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <span>{v.recebido ? "✅" : "⏳"}</span>
            <div>
              <div style={{ fontWeight: 600 }}>
                {v.nome} ({v.pct}%)
              </div>
              <div style={{ fontSize: 10.5, color: C.text3 }}>{formatDateBR(v.dataLib)}</div>
            </div>
          </div>
          <span style={{ fontWeight: 700, color: v.recebido ? C.green : C.amber }}>
            {formatCurrencyBRL(v.valorLib)}
          </span>
        </div>
      ))}
      <SecTit icon="📝">Anotações</SecTit>
      {(obra.notas || []).map((n) => (
        <div
          key={n.id}
          style={{ background: C.surf, borderRadius: 8, padding: "10px", marginBottom: 8, fontSize: 12.5 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontWeight: 700, color: C.blue }}>{n.autor}</span>
            <span style={{ color: C.text3 }}>{formatDateBR(n.data)}</span>
          </div>
          <div>{n.texto}</div>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <input
          style={{ ...inpStyle, flex: 1 }}
          value={notaT}
          onChange={(e) => setNotaT(e.target.value)}
          placeholder="Nova anotação..."
        />
        <Btn variant="ghost" onClick={() => void addNota()}>
          Salvar
        </Btn>
      </div>
    </div>
  );
}

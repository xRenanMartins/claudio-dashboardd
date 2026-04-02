import { useConstructionStore } from "@/store/constructionStore";
import { useShallow } from "zustand/react/shallow";
import { GestaoDocumentos } from "@/features/documents/GestaoDocumentos";
import { formatCurrencyBRL } from "@/shared/lib/format";
import { colors as C } from "@/shared/theme/colors";
import { Badge, Bar, Btn, G, Modal } from "@/shared/ui/Primitives";
import type { Cliente } from "@/types/domain";

export function ClienteDetalheModal({
  open,
  cliente,
  onClose,
}: {
  open: boolean;
  cliente: Cliente | null;
  onClose: () => void;
}) {
  const {
    obras,
    documentos,
    pastas,
    setPastas,
    setDocumentos,
    clienteDetAba,
    setClienteDetAba,
    setFCliente,
    setEditId,
    setMCliente,
    setMClDet,
  } = useConstructionStore(
    useShallow((s) => ({
      obras: s.obras,
      documentos: s.documentos,
      pastas: s.pastas,
      setPastas: s.setPastas,
      setDocumentos: s.setDocumentos,
      clienteDetAba: s.clienteDetAba,
      setClienteDetAba: s.setClienteDetAba,
      setFCliente: s.setFCliente,
      setEditId: s.setEditId,
      setMCliente: s.setMCliente,
      setMClDet: s.setMClDet,
    }))
  );

  if (!cliente) return null;
  const cl = cliente;
  const clObras = obras.filter((o) => o.clienteId === cl.id);

  const ABAS_CL = [
    { id: "info", label: "👤 Informações" },
    { id: "documentos", label: "📂 Documentos" },
    { id: "obras", label: "🏗️ Obras" },
  ] as const;

  return (
    <Modal
      open={open}
      onClose={onClose}
      xl
      title={`👤 ${cl.nome}`}
      footer={
        <>
          <Btn variant="secondary" onClick={onClose}>
            Fechar
          </Btn>
          <Btn
            variant="ghost"
            onClick={() => {
              setFCliente({ ...cl });
              setEditId(cl.id);
              setMCliente(true);
              setMClDet(null);
            }}
          >
            ✏️ Editar
          </Btn>
        </>
      }
    >
      <div>
        <div
          style={{
            display: "flex",
            gap: 3,
            background: "#E8EDF4",
            borderRadius: 10,
            padding: 4,
            marginBottom: 18,
          }}
        >
          {ABAS_CL.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setClienteDetAba(a.id)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: 7,
                border: "none",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                background: clienteDetAba === a.id ? C.card : "none",
                color: clienteDetAba === a.id ? C.blue : C.text2,
                boxShadow: clienteDetAba === a.id ? "0 1px 4px rgba(0,0,0,.1)" : "none",
              }}
            >
              {a.label}
              {a.id === "documentos" && (
                <span
                  style={{
                    marginLeft: 4,
                    background: C.purpleLt,
                    color: C.purple,
                    borderRadius: 99,
                    padding: "1px 7px",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {documentos.filter((d) => d.clienteId === cl.id).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {clienteDetAba === "info" && (
          <G cols={2}>
            {(
              [
                ["CPF", cl.cpf],
                ["Telefone", cl.tel],
                ["E-mail", cl.email],
                ["Cidade", cl.cidade ? `${cl.cidade}/${cl.uf}` : "—"],
              ] as const
            ).map(([l, v]) => (
              <div key={l} style={{ background: C.surf, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: C.text3 }}>{l}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{v || "—"}</div>
              </div>
            ))}
            {cl.obs && (
              <div style={{ gridColumn: "span 2", background: C.surf, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: C.text3, marginBottom: 4 }}>Observações</div>
                <div style={{ fontSize: 13 }}>{cl.obs}</div>
              </div>
            )}
          </G>
        )}

        {clienteDetAba === "documentos" && (
          <GestaoDocumentos
            clienteId={cl.id}
            pastas={pastas}
            setPastas={setPastas}
            documentos={documentos}
            setDocumentos={setDocumentos}
          />
        )}

        {clienteDetAba === "obras" && (
          <div>
            {clObras.length === 0 ? (
              <div style={{ textAlign: "center", color: C.text3, padding: 32 }}>Nenhuma obra para este cliente.</div>
            ) : (
              clObras.map((o) => {
                const lib =
                  o.vistorias?.filter((v) => v.recebido).reduce((a, v) => a + (+v.valorLib || 0), 0) || 0;
                return (
                  <div key={o.id} style={{ background: C.surf, borderRadius: 10, padding: "14px", marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{o.nome}</div>
                        <Badge label={o.status || ""} cor={o.status} />
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 11, color: C.text3 }}>Valor venda</div>
                        <div style={{ fontWeight: 700, color: C.green }}>{formatCurrencyBRL(o.valorVenda)}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ color: C.text2 }}>Liberado Caixa</span>
                      <span style={{ fontWeight: 700, color: C.green }}>{formatCurrencyBRL(lib)}</span>
                    </div>
                    <Bar pct={o.financCaixa ? (lib / +o.financCaixa) * 100 : 0} cor={C.green} />
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}

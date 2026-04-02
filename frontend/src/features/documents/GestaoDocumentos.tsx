import { PASTAS_DEFAULT } from "@/shared/constants/catalogs";
import { hojeISO } from "@/shared/lib/dates";
import { formatBytes, formatDateBR } from "@/shared/lib/format";
import { createId } from "@/shared/lib/id";
import { colors as C } from "@/shared/theme/colors";
import {
  Btn,
  Field,
  Inp,
  inpStyle,
  Modal,
} from "@/shared/ui/Primitives";
import type { DocumentoCliente, PastaCliente } from "@/types/domain";
import { useRef, useState } from "react";
import { fileIcon } from "./fileIcon";

type AsyncSetter<T> = (value: T | ((prev: T) => T)) => Promise<void>;

type Props = {
  clienteId: string;
  pastas: PastaCliente[];
  setPastas: AsyncSetter<PastaCliente[]>;
  documentos: DocumentoCliente[];
  setDocumentos: AsyncSetter<DocumentoCliente[]>;
  inline?: boolean;
};

const ICONES = ["📁", "🪪", "🏦", "📜", "🏗️", "📊", "📝", "🖼️", "📋", "🔑", "💼", "📌"];
const CORES = ["#1565C0", "#2E7D32", "#E65100", "#6A1B9A", "#00838F", "#C62828", "#546E7A", "#F57F17"];

export function GestaoDocumentos({
  clienteId,
  pastas,
  setPastas,
  documentos,
  setDocumentos,
  inline = false,
}: Props) {
  const [pastaSel, setPastaSel] = useState<string | null>(null);
  const [mNovaPasta, setMNovaPasta] = useState(false);
  const [mPreview, setMPreview] = useState<DocumentoCliente | null>(null);
  const [novaPastaNome, setNovaPastaNome] = useState("");
  const [novaPastaIcone, setNovaPastaIcone] = useState("📁");
  const [novaPastaCor, setNovaPastaCor] = useState("#1565C0");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const pastasCliente = pastas.filter((p) => p.clienteId === clienteId);
  const docsCliente = documentos.filter((d) => d.clienteId === clienteId);
  const docsPasta = pastaSel ? docsCliente.filter((d) => d.pastaId === pastaSel) : docsCliente;

  const criarPastasDefault = async () => {
    const novas = PASTAS_DEFAULT.map((p) => ({ ...p, id: createId(), clienteId }));
    await setPastas((prev) => [...prev, ...novas]);
  };

  const criarPasta = async () => {
    if (!novaPastaNome.trim()) return;
    await setPastas((prev) => [
      ...prev,
      { id: createId(), clienteId, nome: novaPastaNome, icone: novaPastaIcone, cor: novaPastaCor },
    ]);
    setNovaPastaNome("");
    setMNovaPasta(false);
  };

  const remPasta = async (id: string) => {
    await setPastas((prev) => prev.filter((p) => p.id !== id));
    await setDocumentos((prev) => prev.filter((d) => d.pastaId !== id));
    if (pastaSel === id) setPastaSel(null);
  };

  const updateDocPasta = (docId: string, pastaId: string) => {
    void setDocumentos((prev) => prev.map((d) => (d.id === docId ? { ...d, pastaId } : d)));
  };

  const uploadArquivo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? [...e.target.files] : [];
    if (!files.length) return;
    setUploading(true);
    for (const file of files) {
      await new Promise<void>((res) => {
        const reader = new FileReader();
        reader.onload = async (ev) => {
          const doc: DocumentoCliente = {
            id: createId(),
            clienteId,
            pastaId: pastaSel || "",
            nome: file.name,
            tipo: file.type,
            tamanho: file.size,
            data: hojeISO(),
            base64: String(ev.target?.result ?? ""),
          };
          await setDocumentos((prev) => [doc, ...prev]);
          res();
        };
        reader.readAsDataURL(file);
      });
    }
    setUploading(false);
    e.target.value = "";
  };

  const remDoc = async (id: string) => {
    await setDocumentos((prev) => prev.filter((d) => d.id !== id));
  };

  const downloadDoc = (doc: DocumentoCliente) => {
    const a = document.createElement("a");
    a.href = doc.base64;
    a.download = doc.nome;
    a.click();
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
        <Btn sm onClick={() => setMNovaPasta(true)}>
          + Nova Pasta
        </Btn>
        {pastasCliente.length === 0 && (
          <Btn sm variant="ghost" onClick={() => void criarPastasDefault()}>
            ✨ Criar pastas padrão
          </Btn>
        )}
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <input
            ref={fileRef}
            type="file"
            multiple
            style={{ display: "none" }}
            onChange={(ev) => void uploadArquivo(ev)}
          />
          <Btn sm variant="success" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? "⏳ Enviando..." : "📎 Anexar arquivo"}
          </Btn>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: inline ? "1fr" : "200px 1fr", gap: 14 }}>
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: C.text3,
              textTransform: "uppercase",
              letterSpacing: 0.5,
              marginBottom: 8,
            }}
          >
            Pastas
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setPastaSel(null)}
            onKeyDown={(e) => e.key === "Enter" && setPastaSel(null)}
            style={{
              padding: "9px 12px",
              borderRadius: 9,
              border: `2px solid ${pastaSel === null ? "#1565C0" : C.border}`,
              background: pastaSel === null ? C.blueLt : "#fff",
              cursor: "pointer",
              marginBottom: 6,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: 600, fontSize: 13, color: pastaSel === null ? C.blue : C.text }}>
              📂 Todos
            </span>
            <span
              style={{
                background: C.surf,
                borderRadius: 99,
                padding: "2px 8px",
                fontSize: 11,
                fontWeight: 700,
                color: C.text3,
              }}
            >
              {docsCliente.length}
            </span>
          </div>

          {pastasCliente.length === 0 ? (
            <div style={{ textAlign: "center", color: C.text3, fontSize: 12, padding: "20px 8px" }}>
              Nenhuma pasta.
              <br />
              Crie uma acima!
            </div>
          ) : (
            pastasCliente.map((p) => {
              const qtd = docsCliente.filter((d) => d.pastaId === p.id).length;
              return (
                <div
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setPastaSel(p.id)}
                  onKeyDown={(e) => e.key === "Enter" && setPastaSel(p.id)}
                  style={{
                    padding: "9px 12px",
                    borderRadius: 9,
                    border: `2px solid ${pastaSel === p.id ? p.cor : C.border}`,
                    background: pastaSel === p.id ? `${p.cor}15` : "#fff",
                    cursor: "pointer",
                    marginBottom: 6,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transition: "all .15s",
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: 12.5, color: pastaSel === p.id ? p.cor : C.text }}>
                    {p.icone} {p.nome}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span
                      style={{
                        background: C.surf,
                        borderRadius: 99,
                        padding: "2px 8px",
                        fontSize: 11,
                        fontWeight: 700,
                        color: C.text3,
                      }}
                    >
                      {qtd}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void remPasta(p.id);
                      }}
                      style={{
                        background: "none",
                        border: "none",
                        color: C.text3,
                        cursor: "pointer",
                        fontSize: 12,
                        padding: "0 2px",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: C.text3,
              textTransform: "uppercase",
              letterSpacing: 0.5,
              marginBottom: 8,
            }}
          >
            {pastaSel ? pastasCliente.find((p) => p.id === pastaSel)?.nome || "Pasta" : "Todos os documentos"}
            <span style={{ fontWeight: 400, marginLeft: 6 }}>({docsPasta.length})</span>
          </div>

          {docsPasta.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                color: C.text3,
                padding: "40px 0",
                fontSize: 13,
                background: C.surf,
                borderRadius: 10,
                border: `2px dashed ${C.border}`,
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>📂</div>
              Nenhum documento aqui.
              <br />
              <span style={{ fontSize: 12 }}>Clique em &quot;Anexar arquivo&quot; para adicionar.</span>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 10 }}>
              {docsPasta.map((doc) => {
                const isImg = doc.tipo?.startsWith("image/");
                return (
                  <div
                    key={doc.id}
                    style={{
                      background: C.card,
                      border: `1px solid ${C.border}`,
                      borderRadius: 10,
                      overflow: "hidden",
                      boxShadow: "0 1px 6px rgba(13,27,42,.07)",
                    }}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setMPreview(doc)}
                      onKeyDown={(e) => e.key === "Enter" && setMPreview(doc)}
                      style={{
                        cursor: "pointer",
                        background: C.surf,
                        height: 80,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                      }}
                    >
                      {isImg ? (
                        <img src={doc.base64} alt={doc.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : (
                        <span style={{ fontSize: 36 }}>{fileIcon(doc.nome)}</span>
                      )}
                    </div>
                    <div style={{ padding: "8px 10px" }}>
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 600,
                          color: C.text,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                        title={doc.nome}
                      >
                        {doc.nome}
                      </div>
                      <div style={{ fontSize: 10.5, color: C.text3, marginTop: 2 }}>
                        {formatDateBR(doc.data)} · {formatBytes(doc.tamanho || 0)}
                      </div>
                      {pastasCliente.length > 0 && (
                        <select
                          value={doc.pastaId || ""}
                          onChange={(e) => updateDocPasta(doc.id, e.target.value)}
                          style={{ ...inpStyle, fontSize: 10.5, padding: "3px 6px", marginTop: 4 }}
                        >
                          <option value="">📂 Sem pasta</option>
                          {pastasCliente.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.icone} {p.nome}
                            </option>
                          ))}
                        </select>
                      )}
                      <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                        <button
                          type="button"
                          onClick={() => downloadDoc(doc)}
                          style={{
                            flex: 1,
                            background: C.blueLt,
                            border: "none",
                            borderRadius: 6,
                            padding: "4px",
                            cursor: "pointer",
                            color: C.blue,
                            fontSize: 11,
                            fontWeight: 600,
                          }}
                        >
                          ⬇️ Baixar
                        </button>
                        <button
                          type="button"
                          onClick={() => void remDoc(doc.id)}
                          style={{
                            background: C.redLt,
                            border: "none",
                            borderRadius: 6,
                            padding: "4px 8px",
                            cursor: "pointer",
                            color: C.red,
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Modal
        open={mNovaPasta}
        onClose={() => setMNovaPasta(false)}
        title="📁 Nova Pasta"
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMNovaPasta(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void criarPasta()}>Criar</Btn>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Inp
            label="Nome da Pasta *"
            value={novaPastaNome}
            onChange={(e) => setNovaPastaNome(e.target.value)}
            placeholder="Ex: Certidões, Contratos..."
          />
          <Field label="Ícone">
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {ICONES.map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setNovaPastaIcone(ic)}
                  style={{
                    fontSize: 20,
                    padding: "6px 8px",
                    borderRadius: 7,
                    border: `2px solid ${novaPastaIcone === ic ? C.blue : C.border}`,
                    background: novaPastaIcone === ic ? C.blueLt : "#fff",
                    cursor: "pointer",
                  }}
                >
                  {ic}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Cor">
            <div style={{ display: "flex", gap: 6 }}>
              {CORES.map((cor) => (
                <button
                  key={cor}
                  type="button"
                  aria-label={cor}
                  onClick={() => setNovaPastaCor(cor)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    border: `3px solid ${novaPastaCor === cor ? "#000" : "transparent"}`,
                    background: cor,
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!mPreview}
        onClose={() => setMPreview(null)}
        title={mPreview?.nome || ""}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMPreview(null)}>
              Fechar
            </Btn>
            {mPreview && (
              <Btn onClick={() => downloadDoc(mPreview)}>⬇️ Baixar</Btn>
            )}
          </>
        }
      >
        {mPreview && (
          <div style={{ textAlign: "center" }}>
            {mPreview.tipo?.startsWith("image/") ? (
              <img src={mPreview.base64} alt={mPreview.nome} style={{ maxWidth: "100%", maxHeight: 500, borderRadius: 8 }} />
            ) : (
              <div style={{ padding: "40px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 12 }}>{fileIcon(mPreview.nome)}</div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{mPreview.nome}</div>
                <div style={{ color: C.text3, marginTop: 4 }}>
                  {formatBytes(mPreview.tamanho || 0)} · {formatDateBR(mPreview.data)}
                </div>
                <div style={{ marginTop: 16 }}>
                  <Btn onClick={() => downloadDoc(mPreview!)}>⬇️ Baixar arquivo</Btn>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

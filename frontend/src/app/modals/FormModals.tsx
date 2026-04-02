import { useConstructionStore } from "@/store/constructionStore";
import { useShallow } from "zustand/react/shallow";
import {
  CATS_DES,
  CATS_MAT,
  CATS_REC,
  FORMAS_PAG,
  STATUS_ETAPA,
  STATUS_OBRA,
} from "@/shared/constants/catalogs";
import { hojeISO } from "@/shared/lib/dates";
import { formatCurrencyBRL } from "@/shared/lib/format";
import { createId } from "@/shared/lib/id";
import { colors as C } from "@/shared/theme/colors";
import {
  Btn,
  Field,
  G,
  Inp,
  Modal,
  SecTit,
  Sel,
  Textarea,
  inpStyle,
} from "@/shared/ui/Primitives";
import type {
  Cliente,
  Compra,
  EtapaCronograma,
  Fornecedor,
  Funcionario,
  Lancamento,
  Obra,
  Vistoria,
} from "@/types/domain";

export function FormModals() {
  const {
    mObra,
    setMObra,
    mCompra,
    setMCompra,
    mLanc,
    setMLanc,
    mEtapa,
    setMEtapa,
    mCliente,
    setMCliente,
    mFuncionario,
    setMFuncionario,
    mFornecedor,
    setMFornecedor,
    mDel,
    setMDel,
    editId,
    fObra,
    setFObra,
    fCompra,
    setFCompra,
    fLanc,
    setFLanc,
    fEtapa,
    setFEtapa,
    fCliente,
    setFCliente,
    fFuncionario,
    setFFuncionario,
    fFornecedor,
    setFFornecedor,
    clientes,
    obras,
    funcionarios,
    salvarObra,
    salvarCompra,
    salvarLanc,
    salvarEtapa,
    salvarCliente,
    salvarFuncionario,
    salvarFornecedor,
    confirmarDelete,
    clienteNome,
  } = useConstructionStore(
    useShallow((s) => ({
      mObra: s.mObra,
      setMObra: s.setMObra,
      mCompra: s.mCompra,
      setMCompra: s.setMCompra,
      mLanc: s.mLanc,
      setMLanc: s.setMLanc,
      mEtapa: s.mEtapa,
      setMEtapa: s.setMEtapa,
      mCliente: s.mCliente,
      setMCliente: s.setMCliente,
      mFuncionario: s.mFuncionario,
      setMFuncionario: s.setMFuncionario,
      mFornecedor: s.mFornecedor,
      setMFornecedor: s.setMFornecedor,
      mDel: s.mDel,
      setMDel: s.setMDel,
      editId: s.editId,
      fObra: s.fObra,
      setFObra: s.setFObra,
      fCompra: s.fCompra,
      setFCompra: s.setFCompra,
      fLanc: s.fLanc,
      setFLanc: s.setFLanc,
      fEtapa: s.fEtapa,
      setFEtapa: s.setFEtapa,
      fCliente: s.fCliente,
      setFCliente: s.setFCliente,
      fFuncionario: s.fFuncionario,
      setFFuncionario: s.setFFuncionario,
      fFornecedor: s.fFornecedor,
      setFFornecedor: s.setFFornecedor,
      clientes: s.clientes,
      obras: s.obras,
      funcionarios: s.funcionarios,
      salvarObra: s.salvarObra,
      salvarCompra: s.salvarCompra,
      salvarLanc: s.salvarLanc,
      salvarEtapa: s.salvarEtapa,
      salvarCliente: s.salvarCliente,
      salvarFuncionario: s.salvarFuncionario,
      salvarFornecedor: s.salvarFornecedor,
      confirmarDelete: s.confirmarDelete,
      clienteNome: s.clienteNome,
    }))
  );

  return (
    <>
      <Modal
        open={mObra}
        onClose={() => setMObra(false)}
        xl
        title={editId ? "✏️ Editar Obra" : "🏗️ Nova Obra"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMObra(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarObra()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={3}>
          <Sel
            label="Cliente *"
            span={2}
            options={clientes}
            value={fObra.clienteId || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, clienteId: e.target.value }))}
            blank="Selecione o cliente"
          />
          <Sel
            label="Status"
            options={[...STATUS_OBRA]}
            value={fObra.status || "Em andamento"}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, status: e.target.value }))}
          />
          <Inp
            label="Nome da Obra"
            span={3}
            value={fObra.nome || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, nome: e.target.value }))}
          />
          <Inp
            label="Endereço"
            span={2}
            value={fObra.endereco || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, endereco: e.target.value }))}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 60px", gap: 8 }}>
            <Inp
              label="Cidade"
              value={fObra.cidade || ""}
              onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, cidade: e.target.value }))}
            />
            <Inp
              label="UF"
              value={fObra.uf || ""}
              onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, uf: e.target.value }))}
            />
          </div>
          <Inp
            label="Valor Venda *"
            type="number"
            value={String(fObra.valorVenda ?? "")}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, valorVenda: e.target.value }))}
          />
          <Inp
            label="Financ. Caixa"
            type="number"
            value={String(fObra.financCaixa ?? "")}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, financCaixa: e.target.value }))}
          />
          <Field label="Entrada">
            <div style={{ ...inpStyle, background: C.greenLt, color: C.green, fontWeight: 700 }}>
              {formatCurrencyBRL((+fObra.valorVenda! || 0) - (+fObra.financCaixa! || 0))}
            </div>
          </Field>
          <Inp
            label="Lote"
            type="number"
            value={String(fObra.lote ?? "")}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, lote: e.target.value }))}
          />
          <Inp
            label="Início"
            type="date"
            value={fObra.dataInicio || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, dataInicio: e.target.value }))}
          />
          <Inp
            label="Prev. Entrega"
            type="date"
            value={fObra.dataPrevFim || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, dataPrevFim: e.target.value }))}
          />
          <Inp
            label="Nº Contrato"
            value={fObra.contratoNum || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, contratoNum: e.target.value }))}
          />
          <Inp
            label="Banco"
            span={2}
            value={fObra.contratoBanco || ""}
            onChange={(e) => setFObra((p: Partial<Obra>) => ({ ...p, contratoBanco: e.target.value }))}
          />
        </G>
        <SecTit icon="🏦">Vistorias</SecTit>
        {(fObra.vistorias || []).map((v: Vistoria) => (
          <div
            key={v.id}
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 55px 110px 120px auto auto",
              gap: 8,
              marginBottom: 8,
              alignItems: "flex-end",
            }}
          >
            <Field label="Nome">
              <input
                style={inpStyle}
                value={v.nome}
                onChange={(e) =>
                  setFObra((p: Partial<Obra>) => ({
                    ...p,
                    vistorias: p.vistorias?.map((x: Vistoria) =>
                      x.id === v.id ? { ...x, nome: e.target.value } : x
                    ),
                  }))
                }
              />
            </Field>
            <Field label="%">
              <input
                style={inpStyle}
                type="number"
                value={v.pct as never}
                onChange={(e) =>
                  setFObra((p: Partial<Obra>) => ({
                    ...p,
                    vistorias: p.vistorias?.map((x: Vistoria) =>
                      x.id === v.id ? { ...x, pct: e.target.value } : x
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Valor (R$)">
              <input
                style={inpStyle}
                type="number"
                value={v.valorLib as never}
                onChange={(e) =>
                  setFObra((p: Partial<Obra>) => ({
                    ...p,
                    vistorias: p.vistorias?.map((x: Vistoria) =>
                      x.id === v.id ? { ...x, valorLib: e.target.value } : x
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Data">
              <input
                style={inpStyle}
                type="date"
                value={v.dataLib}
                onChange={(e) =>
                  setFObra((p: Partial<Obra>) => ({
                    ...p,
                    vistorias: p.vistorias?.map((x: Vistoria) =>
                      x.id === v.id ? { ...x, dataLib: e.target.value } : x
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Rec.">
              <label style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer", marginTop: 4 }}>
                <input
                  type="checkbox"
                  checked={v.recebido}
                  onChange={(e) =>
                    setFObra((p: Partial<Obra>) => ({
                      ...p,
                      vistorias: p.vistorias?.map((x: Vistoria) =>
                        x.id === v.id ? { ...x, recebido: e.target.checked } : x
                      ),
                    }))
                  }
                />
                {v.recebido ? "✅" : "⏳"}
              </label>
            </Field>
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <button
                type="button"
                onClick={() =>
                  setFObra((p: Partial<Obra>) => ({
                    ...p,
                    vistorias: p.vistorias?.filter((x: Vistoria) => x.id !== v.id),
                  }))
                }
                style={{
                  background: C.redLt,
                  border: "none",
                  borderRadius: 7,
                  padding: "8px 10px",
                  cursor: "pointer",
                  color: C.red,
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
        <Btn
          variant="ghost"
          sm
          onClick={() =>
            setFObra((p: Partial<Obra>) => ({
              ...p,
              vistorias: [
                ...(p.vistorias || []),
                { id: createId(), nome: "", pct: "", valorLib: "", dataLib: "", recebido: false },
              ],
            }))
          }
        >
          + Vistoria
        </Btn>
      </Modal>

      <Modal
        open={mCompra}
        onClose={() => setMCompra(false)}
        wide
        title={editId ? "✏️ Editar Compra" : "🛒 Nova Compra"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMCompra(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarCompra()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={2}>
          <Sel
            label="Obra *"
            options={obras.map((o) => ({ id: o.id, nome: o.nome || clienteNome(o.clienteId) }))}
            value={fCompra.obraId || ""}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, obraId: e.target.value }))}
            blank="Selecione"
          />
          <Sel
            label="Categoria *"
            options={[...CATS_MAT]}
            value={fCompra.cat || CATS_MAT[0]}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, cat: e.target.value }))}
          />
          <Inp
            label="Descrição *"
            span={2}
            value={fCompra.desc || ""}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, desc: e.target.value }))}
          />
          <Inp
            label="Qtd"
            type="number"
            value={String(fCompra.qtd ?? "")}
            onChange={(e) => {
              const q = e.target.value;
              setFCompra((p: Partial<Compra>) => ({
                ...p,
                qtd: q,
                total: q && p.vunit ? (+q * +p.vunit).toFixed(2) : p.total,
              }));
            }}
          />
          <Inp
            label="Valor Unit."
            type="number"
            value={String(fCompra.vunit ?? "")}
            onChange={(e) => {
              const v = e.target.value;
              setFCompra((p: Partial<Compra>) => ({
                ...p,
                vunit: v,
                total: v && p.qtd ? (+v * +p.qtd).toFixed(2) : p.total,
              }));
            }}
          />
          <Inp
            label="Total (R$) *"
            type="number"
            value={String(fCompra.total ?? "")}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, total: e.target.value }))}
          />
          <Inp
            label="Nota Fiscal"
            value={fCompra.nf || ""}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, nf: e.target.value }))}
          />
          <Inp
            label="Data *"
            type="date"
            value={fCompra.data || hojeISO()}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, data: e.target.value }))}
          />
          <Sel
            label="Forma Pgto"
            options={[...FORMAS_PAG]}
            value={fCompra.forma || "PIX"}
            onChange={(e) => setFCompra((p: Partial<Compra>) => ({ ...p, forma: e.target.value }))}
          />
          <Field label="Pagamento" span={2}>
            <div style={{ display: "flex", gap: 8 }}>
              {(["Pago", "Em aberto"] as const).map((s) => (
                <label
                  key={s}
                  onClick={() => setFCompra((p: Partial<Compra>) => ({ ...p, pago: s === "Pago" }))}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: 9,
                    borderRadius: 8,
                    cursor: "pointer",
                    border: `2px solid ${
                      fCompra.pago === (s === "Pago")
                        ? s === "Pago"
                          ? C.green
                          : C.amber
                        : C.border
                    }`,
                    background:
                      fCompra.pago === (s === "Pago")
                        ? s === "Pago"
                          ? C.greenLt
                          : C.amberLt
                        : "#fff",
                    fontWeight: 700,
                    color:
                      fCompra.pago === (s === "Pago")
                        ? s === "Pago"
                          ? C.green
                          : C.amber
                        : C.text2,
                  }}
                >
                  {s === "Pago" ? "✅ Pago" : "⏳ Aberto"}
                </label>
              ))}
            </div>
          </Field>
        </G>
      </Modal>

      <Modal
        open={mLanc}
        onClose={() => setMLanc(false)}
        title={editId ? "✏️ Editar" : fLanc.tipo === "receita" ? "⬆️ Nova Receita" : "⬇️ Nova Despesa"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMLanc(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarLanc()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={2}>
          <Field label="Tipo" span={2}>
            <div style={{ display: "flex", gap: 8 }}>
              {(["receita", "despesa"] as const).map((t) => (
                <label
                  key={t}
                  onClick={() =>
                    setFLanc((p: Partial<Lancamento>) => ({
                      ...p,
                      tipo: t,
                      cat: t === "receita" ? CATS_REC[0] : CATS_DES[0],
                    }))
                  }
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    padding: 10,
                    borderRadius: 8,
                    cursor: "pointer",
                    border: `2px solid ${fLanc.tipo === t ? (t === "receita" ? C.green : C.red) : C.border}`,
                    background: fLanc.tipo === t ? (t === "receita" ? C.greenLt : C.redLt) : "#fff",
                    fontWeight: 700,
                    color: fLanc.tipo === t ? (t === "receita" ? C.green : C.red) : C.text2,
                  }}
                >
                  {t === "receita" ? "⬆️ Receita" : "⬇️ Despesa"}
                </label>
              ))}
            </div>
          </Field>
          <Inp
            label="Data *"
            type="date"
            value={fLanc.data || hojeISO()}
            onChange={(e) => setFLanc((p: Partial<Lancamento>) => ({ ...p, data: e.target.value }))}
          />
          <Inp
            label="Valor (R$) *"
            type="number"
            value={String(fLanc.valor ?? "")}
            onChange={(e) => setFLanc((p: Partial<Lancamento>) => ({ ...p, valor: e.target.value }))}
          />
          <Sel
            label="Categoria"
            options={fLanc.tipo === "receita" ? [...CATS_REC] : [...CATS_DES]}
            value={fLanc.cat || (fLanc.tipo === "receita" ? CATS_REC[0] : CATS_DES[0])}
            onChange={(e) => setFLanc((p: Partial<Lancamento>) => ({ ...p, cat: e.target.value }))}
          />
          <Sel
            label="Status"
            options={["recebido", "pago", "previsto", "cancelado"]}
            value={fLanc.status || "previsto"}
            onChange={(e) => setFLanc((p: Partial<Lancamento>) => ({ ...p, status: e.target.value as never }))}
          />
          <Inp
            label="Descrição *"
            span={2}
            value={fLanc.desc || ""}
            onChange={(e) => setFLanc((p: Partial<Lancamento>) => ({ ...p, desc: e.target.value }))}
          />
          <Sel
            label="Vincular à Obra"
            span={2}
            options={obras.map((o) => ({ id: o.id, nome: o.nome || clienteNome(o.clienteId) }))}
            value={fLanc.obraId || ""}
            onChange={(e) => setFLanc((p: Partial<Lancamento>) => ({ ...p, obraId: e.target.value }))}
            blank="— Geral —"
          />
        </G>
      </Modal>

      <Modal
        open={mEtapa}
        onClose={() => setMEtapa(false)}
        wide
        title={editId ? "✏️ Editar Etapa" : "➕ Nova Etapa"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMEtapa(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarEtapa()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={2}>
          <Sel
            label="Obra *"
            span={2}
            options={obras.map((o) => ({ id: o.id, nome: o.nome || clienteNome(o.clienteId) }))}
            value={fEtapa.obraId || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, obraId: e.target.value }))}
            blank="Selecione"
          />
          <Inp
            label="Nome *"
            span={2}
            value={fEtapa.nome || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, nome: e.target.value }))}
          />
          <Sel
            label="Responsável"
            options={funcionarios}
            value={fEtapa.resp || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, resp: e.target.value }))}
            blank="— Sem resp. —"
          />
          <Sel
            label="Status"
            options={[...STATUS_ETAPA]}
            value={fEtapa.status || "Não iniciada"}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, status: e.target.value }))}
          />
          <Inp
            label="% Avanço"
            type="number"
            value={String(fEtapa.pctReal ?? 0)}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, pctReal: e.target.value }))}
          />
          <Inp
            label="Prev. Início"
            type="date"
            value={fEtapa.dtPrevIni || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, dtPrevIni: e.target.value }))}
          />
          <Inp
            label="Prev. Fim"
            type="date"
            value={fEtapa.dtPrevFim || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, dtPrevFim: e.target.value }))}
          />
          <Inp
            label="Real Início"
            type="date"
            value={fEtapa.dtRealIni || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, dtRealIni: e.target.value }))}
          />
          <Inp
            label="Real Fim"
            type="date"
            value={fEtapa.dtRealFim || ""}
            onChange={(e) => setFEtapa((p: Partial<EtapaCronograma>) => ({ ...p, dtRealFim: e.target.value }))}
          />
        </G>
      </Modal>

      <Modal
        open={mCliente}
        onClose={() => setMCliente(false)}
        title={editId ? "✏️ Editar Cliente" : "👤 Novo Cliente"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMCliente(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarCliente()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={2}>
          <Inp
            label="Nome *"
            span={2}
            value={fCliente.nome || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, nome: e.target.value }))}
          />
          <Inp
            label="CPF"
            value={fCliente.cpf || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, cpf: e.target.value }))}
          />
          <Inp
            label="Telefone"
            value={fCliente.tel || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, tel: e.target.value }))}
          />
          <Inp
            label="E-mail"
            span={2}
            type="email"
            value={fCliente.email || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, email: e.target.value }))}
          />
          <Inp
            label="Cidade"
            value={fCliente.cidade || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, cidade: e.target.value }))}
          />
          <Inp
            label="UF"
            value={fCliente.uf || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, uf: e.target.value }))}
          />
          <Textarea
            label="Observações"
            span={2}
            value={fCliente.obs || ""}
            onChange={(e) => setFCliente((p: Partial<Cliente>) => ({ ...p, obs: e.target.value }))}
          />
        </G>
      </Modal>

      <Modal
        open={mFuncionario}
        onClose={() => setMFuncionario(false)}
        title={editId ? "✏️ Editar" : "👷 Novo Funcionário"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMFuncionario(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarFuncionario()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={2}>
          <Inp
            label="Nome *"
            span={2}
            value={fFuncionario.nome || ""}
            onChange={(e) => setFFuncionario((p: Partial<Funcionario>) => ({ ...p, nome: e.target.value }))}
          />
          <Inp
            label="Cargo"
            value={fFuncionario.cargo || ""}
            onChange={(e) => setFFuncionario((p: Partial<Funcionario>) => ({ ...p, cargo: e.target.value }))}
          />
          <Inp
            label="Equipe"
            value={fFuncionario.equipe || ""}
            onChange={(e) => setFFuncionario((p: Partial<Funcionario>) => ({ ...p, equipe: e.target.value }))}
          />
          <Inp
            label="Telefone"
            value={fFuncionario.tel || ""}
            onChange={(e) => setFFuncionario((p: Partial<Funcionario>) => ({ ...p, tel: e.target.value }))}
          />
          <Sel
            label="Status"
            options={["Ativo", "Inativo", "Férias"]}
            value={fFuncionario.status || "Ativo"}
            onChange={(e) => setFFuncionario((p: Partial<Funcionario>) => ({ ...p, status: e.target.value }))}
          />
        </G>
      </Modal>

      <Modal
        open={mFornecedor}
        onClose={() => setMFornecedor(false)}
        title={editId ? "✏️ Editar" : "🏭 Novo Fornecedor"}
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMFornecedor(false)}>
              Cancelar
            </Btn>
            <Btn onClick={() => void salvarFornecedor()}>💾 Salvar</Btn>
          </>
        }
      >
        <G cols={2}>
          <Inp
            label="Nome *"
            span={2}
            value={fFornecedor.nome || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, nome: e.target.value }))}
          />
          <Inp
            label="Contato"
            value={fFornecedor.contato || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, contato: e.target.value }))}
          />
          <Inp
            label="CNPJ/CPF"
            value={fFornecedor.cnpj || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, cnpj: e.target.value }))}
          />
          <Inp
            label="Telefone"
            value={fFornecedor.tel || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, tel: e.target.value }))}
          />
          <Inp
            label="E-mail"
            type="email"
            value={fFornecedor.email || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, email: e.target.value }))}
          />
          <Sel
            label="Categoria"
            options={[...CATS_MAT]}
            value={fFornecedor.cat || CATS_MAT[0]}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, cat: e.target.value }))}
          />
          <Inp
            label="Cidade"
            value={fFornecedor.cidade || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, cidade: e.target.value }))}
          />
          <Inp
            label="UF"
            value={fFornecedor.uf || ""}
            onChange={(e) => setFFornecedor((p: Partial<Fornecedor>) => ({ ...p, uf: e.target.value }))}
          />
        </G>
      </Modal>

      <Modal
        open={!!mDel}
        onClose={() => setMDel(null)}
        title="🗑️ Confirmar Exclusão"
        footer={
          <>
            <Btn variant="secondary" onClick={() => setMDel(null)}>
              Cancelar
            </Btn>
            <Btn variant="danger" onClick={() => void confirmarDelete()}>
              Excluir
            </Btn>
          </>
        }
      >
        <p style={{ fontSize: 14, color: C.text2 }}>Tem certeza? Esta ação não pode ser desfeita.</p>
      </Modal>
    </>
  );
}

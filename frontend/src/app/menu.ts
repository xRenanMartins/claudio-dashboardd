import type { MenuId, SubPageId } from "@/types/domain";

export type MenuItem = {
  id: MenuId;
  icon: string;
  label: string;
  subs?: { id: SubPageId; label: string }[];
};

export const MENU: MenuItem[] = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  {
    id: "obras",
    icon: "🏗️",
    label: "Obras",
    subs: [
      { id: "lista", label: "Lista de Obras" },
      { id: "cronograma", label: "Cronograma" },
      { id: "vistorias", label: "Vistorias Caixa" },
    ],
  },
  {
    id: "financeiro",
    icon: "💰",
    label: "Financeiro",
    subs: [
      { id: "fluxo", label: "Fluxo de Caixa" },
      { id: "contasrec", label: "Contas a Receber" },
      { id: "contaspag", label: "Contas a Pagar" },
      { id: "projecao", label: "Projeção" },
    ],
  },
  {
    id: "compras",
    icon: "🛒",
    label: "Compras",
    subs: [
      { id: "lancamentos", label: "Lançamentos" },
      { id: "centrocusto", label: "Centro de Custo" },
      { id: "forn_comp", label: "Fornecedores" },
    ],
  },
  {
    id: "cadastro",
    icon: "📋",
    label: "Cadastro",
    subs: [
      { id: "clientes", label: "Clientes" },
      { id: "documentos", label: "Documentos" },
      { id: "funcionarios", label: "Funcionários" },
      { id: "fornecedores", label: "Fornecedores" },
    ],
  },
];

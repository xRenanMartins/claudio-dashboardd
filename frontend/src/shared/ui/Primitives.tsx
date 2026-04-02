import { colors as C } from "@/shared/theme/colors";
import React, { useEffect, useRef, type ReactNode } from "react";

export const inpStyle: React.CSSProperties = {
  border: `1.5px solid ${C.border}`,
  borderRadius: 7,
  padding: "8px 11px",
  fontSize: 13,
  fontFamily: "inherit",
  color: C.text,
  outline: "none",
  width: "100%",
  background: "#fff",
  boxSizing: "border-box",
};

type BtnProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "success" | "secondary" | "danger" | "ghost" | "amber";
  sm?: boolean;
  full?: boolean;
  disabled?: boolean;
};

const variantStyles: Record<NonNullable<BtnProps["variant"]>, React.CSSProperties> = {
  primary: { background: C.blue, color: "#fff", border: "none" },
  success: { background: C.green, color: "#fff", border: "none" },
  secondary: { background: C.surf, color: C.text, border: `1.5px solid ${C.border}` },
  danger: { background: C.redLt, color: C.red, border: "1.5px solid #FFCDD2" },
  ghost: { background: "none", color: C.blue, border: `1.5px solid ${C.blueLt}` },
  amber: { background: C.amberLt, color: C.amber, border: "1.5px solid #FFCCBC" },
};

export const Btn = React.memo(function Btn({
  children,
  onClick,
  variant = "primary",
  sm,
  full,
  disabled,
}: BtnProps) {
  const s = variantStyles[variant] ?? variantStyles.primary;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        ...s,
        borderRadius: 7,
        padding: sm ? "4px 10px" : "7px 16px",
        fontSize: sm ? 11.5 : 13,
        fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "inherit",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        width: full ? "100%" : undefined,
        justifyContent: full ? "center" : undefined,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {children}
    </button>
  );
});

type BadgeProps = { label: string; cor?: string };

const badgeMap: Record<string, { bg: string; txt: string }> = {
  recebido: { bg: C.greenLt, txt: C.green },
  pago: { bg: C.greenLt, txt: C.green },
  previsto: { bg: C.blueLt, txt: C.blue },
  cancelado: { bg: C.grayLt, txt: C.gray },
  receita: { bg: C.greenLt, txt: C.green },
  despesa: { bg: C.redLt, txt: C.red },
  "Em andamento": { bg: C.blueLt, txt: C.blue },
  Concluída: { bg: C.greenLt, txt: C.green },
  "Não iniciada": { bg: C.grayLt, txt: C.gray },
  Pausada: { bg: C.amberLt, txt: C.amber },
  Paralisada: { bg: C.redLt, txt: C.red },
  Planejamento: { bg: C.purpleLt, txt: C.purple },
};

export const Badge = React.memo(function Badge({ label, cor }: BadgeProps) {
  const c = (cor && badgeMap[cor]) || badgeMap[label] || { bg: C.grayLt, txt: C.gray };
  return (
    <span
      style={{
        background: c.bg,
        color: c.txt,
        padding: "3px 10px",
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
});

type KpiProps = { label: string; value: ReactNode; sub?: string; cor?: string; icon?: string };

export const Kpi = React.memo(function Kpi({ label, value, sub, cor = C.blue, icon }: KpiProps) {
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        padding: "14px 16px",
        boxShadow: "0 2px 8px rgba(13,27,42,.07)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: C.text3,
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {label}
        </div>
        {icon && <span style={{ fontSize: 18 }}>{icon}</span>}
      </div>
      <div style={{ fontSize: 20, fontWeight: 700, color: cor, margin: "6px 0 3px" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: C.text2 }}>{sub}</div>}
    </div>
  );
});

type BarProps = { pct: number | string; cor?: string; h?: number };

export const Bar = React.memo(function Bar({ pct, cor = C.blue, h = 8 }: BarProps) {
  const w = Math.min(100, Math.max(0, +pct || 0));
  return (
    <div style={{ background: C.grayLt, borderRadius: 99, height: h, overflow: "hidden" }}>
      <div
        style={{
          width: `${w}%`,
          height: "100%",
          background: cor,
          borderRadius: 99,
          transition: "width .4s",
        }}
      />
    </div>
  );
});

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
  xl?: boolean;
};

export const Modal = React.memo(function Modal({ open, onClose, title, children, footer, wide, xl }: ModalProps) {
  if (!open) return null;
  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(13,27,42,.55)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 14,
          width: "100%",
          maxWidth: xl ? 960 : wide ? 720 : 520,
          maxHeight: "93vh",
          overflowY: "auto",
          boxShadow: "0 16px 56px rgba(13,27,42,.25)",
        }}
      >
        <div
          style={{
            padding: "16px 22px",
            borderBottom: `1px solid ${C.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            background: "#fff",
            zIndex: 1,
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{title}</h3>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 24,
              cursor: "pointer",
              color: C.text3,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
        <div style={{ padding: "18px 22px" }}>{children}</div>
        {footer && (
          <div
            style={{
              padding: "14px 22px",
              borderTop: `1px solid ${C.border}`,
              display: "flex",
              gap: 8,
              justifyContent: "flex-end",
              position: "sticky",
              bottom: 0,
              background: "#fff",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
});

export type TblRow = { key: string; cells: ReactNode[] };

type TblProps = { cols: string[]; rows: TblRow[]; empty?: string };

export const Tbl = React.memo(function Tbl({ cols, rows, empty }: TblProps) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th
                key={c + i}
                style={{
                  background: C.surf,
                  color: C.text2,
                  fontSize: 10.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: 0.3,
                  padding: "9px 12px",
                  textAlign: "left",
                  borderBottom: `2px solid ${C.border}`,
                  whiteSpace: "nowrap",
                }}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={cols.length}
                style={{ textAlign: "center", color: C.text3, padding: 36, fontSize: 13 }}
              >
                {empty || "Nenhum registro."}
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr
                key={r.key}
                style={{ borderBottom: `1px solid ${C.border}` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#F5F9FF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "";
                }}
              >
                {r.cells.map((c, j) => (
                  <td key={j} style={{ padding: "8px 12px", verticalAlign: "middle" }}>
                    {c}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
});

export function G({ cols = 2, gap = 12, children }: { cols?: number; gap?: number; children: ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols},1fr)`,
        gap,
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

export function Field({
  label,
  span,
  children,
}: {
  label: string;
  span?: number;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        gridColumn: span ? `span ${span}` : undefined,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <label style={{ fontSize: 11.5, fontWeight: 600, color: C.text2 }}>{label}</label>
      {children}
    </div>
  );
}

export function Inp({
  label,
  span,
  ...p
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; span?: number }) {
  return (
    <Field label={label} span={span}>
      <input style={inpStyle} {...p} />
    </Field>
  );
}

type SelOption = string | { id?: string; value?: string; nome?: string; label?: string };

export function Sel({
  label,
  span,
  options,
  blank,
  ...p
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  span?: number;
  options: readonly SelOption[];
  blank?: string;
}) {
  return (
    <Field label={label} span={span}>
      <select style={inpStyle} {...p}>
        {blank && <option value="">{blank}</option>}
        {options.map((o) =>
          typeof o === "string" ? (
            <option key={o} value={o}>
              {o}
            </option>
          ) : (
            <option key={o.id || o.value} value={o.id || o.value}>
              {o.nome || o.label}
            </option>
          )
        )}
      </select>
    </Field>
  );
}

export function Textarea({
  label,
  span,
  ...p
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; span?: number }) {
  return (
    <Field label={label} span={span}>
      <textarea style={{ ...inpStyle, resize: "vertical", minHeight: 70 }} {...p} />
    </Field>
  );
}

export function SecTit({ icon, children, mt }: { icon?: string; children: ReactNode; mt?: number }) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 700,
        color: C.text3,
        textTransform: "uppercase",
        letterSpacing: 0.8,
        paddingBottom: 7,
        borderBottom: `2px solid ${C.surf}`,
        marginBottom: 12,
        marginTop: mt || 20,
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {icon && <span>{icon}</span>}
      {children}
    </div>
  );
}

export function Toast({ msg, onHide }: { msg: string; onHide: () => void }) {
  const onHideRef = useRef(onHide);
  onHideRef.current = onHide;
  useEffect(() => {
    const t = setTimeout(() => onHideRef.current(), 2000);
    return () => clearTimeout(t);
  }, [msg]);
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        background: C.navy,
        color: "#fff",
        padding: "10px 20px",
        borderRadius: 10,
        fontSize: 13,
        fontWeight: 600,
        zIndex: 99999,
        boxShadow: "0 4px 20px rgba(0,0,0,.3)",
      }}
    >
      ✅ {msg}
    </div>
  );
}

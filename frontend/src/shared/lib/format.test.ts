import { formatBytes, formatCurrencyBRL, formatDateBR } from "@/shared/lib/format";

describe("formatCurrencyBRL", () => {
  it("formata número em BRL", () => {
    expect(formatCurrencyBRL(1234.5)).toMatch(/1\.234,50/);
  });

  it("trata valores inválidos como zero", () => {
    expect(formatCurrencyBRL(undefined)).toMatch(/0,00/);
  });
});

describe("formatDateBR", () => {
  it("converte ISO para dd/mm/aaaa", () => {
    expect(formatDateBR("2024-03-15")).toBe("15/03/2024");
  });

  it("retorna em dash para vazio", () => {
    expect(formatDateBR("")).toBe("—");
  });
});

describe("formatBytes", () => {
  it("formata bytes pequenos", () => {
    expect(formatBytes(500)).toBe("500 B");
  });
});

import { fileIcon } from "@/features/documents/fileIcon";

describe("fileIcon", () => {
  it("retorna ícone por extensão", () => {
    expect(fileIcon("doc.pdf")).toBe("📄");
    expect(fileIcon("foto.JPG")).toBe("🖼️");
  });

  it("fallback genérico", () => {
    expect(fileIcon("semextensao")).toBe("📎");
  });
});

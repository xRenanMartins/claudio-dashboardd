import { render, screen } from "@testing-library/react";
import { Btn, Badge } from "@/shared/ui/Primitives";

describe("Btn", () => {
  it("renderiza children e responde a clique", () => {
    const onClick = jest.fn();
    render(<Btn onClick={onClick}>Salvar</Btn>);
    screen.getByRole("button", { name: "Salvar" }).click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("Badge", () => {
  it("exibe o rótulo", () => {
    render(<Badge label="previsto" />);
    expect(screen.getByText("previsto")).toBeInTheDocument();
  });
});

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import HomePage from "../src/pages/HomePage";

afterEach(cleanup);

test("a Home apresenta o título aprovado como único h1 e título do documento", () => {
  render(<HomePage />);

  const title = "Desenvolvedor de sites e ferramentas web.";
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(title);
  expect(document.title).toBe(title);
});

test("mantém os projetos em ordem editorial e sinaliza as capas provisórias", () => {
  render(<HomePage />);
  const section = screen.getByRole("region", { name: "Projetos selecionados" });
  const cards = within(section).getAllByRole("article");
  expect(cards.map((card) => within(card).getByRole("heading", { level: 3 }).textContent)).toEqual([
    "RodriPlanejados",
    "Gerenciador de pedidos e recibos",
    "Organizador de documentos via CLI",
  ]);
  expect(within(section).getAllByRole("img", { name: /prévia ilustrativa/i })).toHaveLength(2);
  expect(within(section).queryByRole("link")).toBeNull();
});

test("distingue as tecnologias em aprofundamento e mantém a ordem dos rótulos", () => {
  render(<HomePage />);
  const section = within(screen.getByRole("region", { name: "Tecnologias" }));
  expect(section.getByRole("heading", { level: 3 }).textContent).toBe("Em aprofundamento");
  expect(section.getByText("Fundamentos de back-end")).toBeTruthy();
  expect(
    section.getAllByRole("list").map((list) =>
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ),
  ).toEqual([
    ["JavaScript", "TypeScript", "React", "HTML5", "CSS", "Tailwind CSS", "Git", "GitHub", "Vite"],
    ["Node.js", "Express"],
  ]);
  expect(section.queryByRole("img")).toBeNull();
});

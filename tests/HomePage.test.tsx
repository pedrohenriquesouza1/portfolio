import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, test } from "vitest";
import HomePage from "../src/pages/HomePage";

afterEach(cleanup);

test("a Home apresenta o título aprovado como único h1 e título do documento", () => {
  render(<HomePage />, { wrapper: MemoryRouter });

  const title = "Desenvolvedor de sites e ferramentas web.";
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(title);
  expect(document.title).toBe(title);
});

test("mantém os projetos em ordem editorial e sinaliza as capas provisórias", () => {
  render(<HomePage />, { wrapper: MemoryRouter });
  const section = screen.getByRole("region", { name: "Projetos selecionados" });
  const cards = within(section).getAllByRole("article");
  expect(cards.map((card) => within(card).getByRole("heading", { level: 3 }).textContent)).toEqual([
    "RodriPlanejados",
    "Gerenciador de pedidos e recibos",
    "Organizador de documentos via CLI",
  ]);
  expect(within(section).getAllByRole("img", { name: /prévia ilustrativa/i })).toHaveLength(2);
  const links = within(section).getAllByRole("link");
  expect(links.map((link) => link.getAttribute("href"))).toEqual([
    "/projetos/rodriplanejados",
    "/projetos/gerenciador",
    "/projetos/organizador-cli",
  ]);
  for (const link of links) {
    expect(within(link).getByRole("img")).toBeTruthy();
    expect(within(link).getByRole("heading", { level: 3 })).toBeTruthy();
  }
});

test("distingue as tecnologias em aprofundamento e mantém a ordem dos rótulos", () => {
  render(<HomePage />, { wrapper: MemoryRouter });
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

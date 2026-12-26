import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import { ArticleText } from "../src/components/ArticleText";
import { projects } from "../src/data/projects";
import { readProject } from "../src/data/projectContent";
import { projectTechnologies } from "../src/data/technologies";
import AboutPage from "../src/pages/AboutPage";
import NotFoundPage from "../src/pages/NotFoundPage";
import ProjectPage from "../src/pages/ProjectPage";
import type { Project } from "../src/types/project";

afterEach(cleanup);

function validateCatalog(entries: readonly Project[]) {
  const slugs = new Set<string>();
  for (const project of entries) {
    const { slug, cover, demo, technologies } = project;
    if (slugs.has(slug)) throw new Error(`${slug}: slug duplicado`);
    slugs.add(slug);
    expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    expect(technologies.length, slug).toBeGreaterThan(0);
    for (const tech of technologies) expect(projectTechnologies, slug).toContain(tech);
    const media = "gif" in demo ? demo.gif : "video" in demo ? demo.video : undefined;
    for (const path of [cover, media]) {
      if (path && !existsSync(`public${path}`)) throw new Error(`${slug}: mídia ausente ${path}`);
    }
    expect(readProject(project).description, slug).toBeTruthy();
  }
}

test("valida o catálogo e identifica registros duplicados e arquivos ausentes", () => {
  validateCatalog(projects);
  const first = projects[0];
  expect(() => validateCatalog([first, first])).toThrow("rodriplanejados: slug duplicado");
  expect(() => validateCatalog([{ ...first, cover: "/ausente.webp" }])).toThrow(
    "rodriplanejados: mídia ausente",
  );
  expect(() => readProject({ ...first, slug: "ausente" })).toThrow("ausente: Markdown ausente");
});

test("exige um marcador isolado após o desenvolvimento, independentemente do idioma", () => {
  const marker = "<!-- tecnologias -->";
  const start = "## A\nTexto\n\n## B\nTexto\n";
  const end = "\n## C\nTexto";
  const parse = (source: string) => readProject(projects[0], source);
  expect(parse(start + marker + end).result).toBe(end.trim());
  expect(() => parse(start + end)).toThrow(/marcador/);
  expect(() => parse(start + marker + "\n" + marker + end)).toThrow(/marcador/);
  expect(() => parse(marker + "\n" + start + end)).toThrow(/marcador/);
  expect(() => parse("# Título\n" + start + marker + end)).toThrow(/título/);
});

test.each(projects)("renderiza $slug em ordem editorial com dados do catálogo", (project) => {
  const page = (
    <MemoryRouter>
      <ProjectPage project={project} />
    </MemoryRouter>
  );
  expect(renderToStaticMarkup(page)).toContain(project.summary);
  render(page);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(project.title);
  expect(screen.getByText("2026")).toBeTruthy();
  const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
  expect(headings).toEqual([
    "Demonstração",
    "Contexto",
    "Desenvolvimento",
    "Tecnologias",
    "Resultado",
    ...("site" in project ? ["Acesso"] : []),
  ]);
  expect(
    within(screen.getByRole("region", { name: "Tecnologias" }))
      .getAllByRole("listitem")
      .map((li) => li.textContent),
  ).toEqual(project.technologies);
  expect(screen.queryByRole("link", { name: "Ver código" })).toBeNull();
  if ("site" in project)
    expect(screen.getByRole("link", { name: "Ver projeto" }).getAttribute("href")).toBe(
      project.site,
    );
  const videos = document.querySelectorAll("video");
  expect(videos).toHaveLength(1);
  expect(videos[0]?.getAttribute("src")).toBe(project.demo.video);
  const caption = document.getElementById("demo-description");
  expect(caption?.textContent).toContain(
    "description" in project.demo ? project.demo.description : "No terminal, informo o caminho",
  );
  fireEvent.error(videos[0]!);
  expect(screen.getByRole("img").getAttribute("src")).toBe(project.cover);
});

test("exibe repositório sem exigir aplicação", () => {
  render(
    <MemoryRouter>
      <ProjectPage project={{ ...projects[1], repository: "https://example.org/code" }} />
    </MemoryRouter>,
  );
  expect(screen.getByRole("link", { name: "Ver código" }).getAttribute("href")).toBe(
    "https://example.org/code",
  );
  expect(screen.queryByRole("link", { name: "Ver projeto" })).toBeNull();
});

test("Sobre conserva o título único e aponta para os dois projetos citados", () => {
  render(
    <MemoryRouter>
      <AboutPage />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Sobre Mim");
  expect(screen.getByRole("link", { name: "Gerenciador de Pedidos" }).getAttribute("href")).toBe(
    "/projetos/gerenciador",
  );
  expect(
    screen.getByRole("link", { name: "Ferramenta de Linha de Comando" }).getAttribute("href"),
  ).toBe("/projetos/organizador-cli");
});

test("ignora HTML bruto e mantém listas e links externos seguros", () => {
  const { container } = render(
    <ArticleText
      text={
        "<script>invalid()</script>\n\n- [Site](https://example.org)\n- [Inseguro](javascript:alert)\n\n[Inválido](/projetos/ausente) [Externo](//example.org)"
      }
    />,
  );
  expect(container.querySelector("script")).toBeNull();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(screen.getByRole("link").textContent).toBe("Site");
  expect(screen.getByRole("link").getAttribute("href")).toBe("https://example.org");
});

test("estado de erro independente do registro de rotas", () => {
  render(<NotFoundPage />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Página não encontrada");
  expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
});

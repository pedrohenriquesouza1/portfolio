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

test("seções extras permanecem no relato e no resultado, com e sem demonstração no Markdown", () => {
  const story = "## A\nUm\n\n## B\nDois\n\n## Extra\nTrês";
  const result = "## C\nQuatro\n\n## D\nCinco";
  const text = story + "\n\n<!-- tecnologias -->\n\n" + result;
  const project = projects[0];
  expect(readProject(project, text)).toEqual({
    story,
    result,
    description: project.demo.description,
  });
  const intro = "<!-- demo -->\n## Preview\nExample\n\n";
  expect(readProject(project, intro + text)).toEqual({ story, result, description: "Example" });
  expect(() => readProject(project, intro + intro + text)).toThrow(/marcador/);
  expect(() => readProject(project, text.replace("## B\nDois", "## B"))).toThrow(/seções/);
  expect(() => readProject(project, text.replace(result, "Sem seção"))).toThrow(/seções/);
  expect(() => readProject({ ...project, demo: { description: "" } }, text)).toThrow(/descrição/);
});

function expectAccess({ site, repository }: Project) {
  const section = screen.queryByRole("region", { name: "Acesso" });
  if (!site && !repository) expect(section).toBeNull();
  else expect(section).toBeTruthy();
  for (const [name, url] of [
    [repository ? "Ver Projeto" : "Ver projeto", site],
    ["Ver Repositório", repository],
  ] as const) {
    const link = screen.queryByRole("link", { name });
    if (url) {
      expect(link?.getAttribute("href")).toBe(url);
      expect(link?.classList.contains("cta")).toBe(url === (site ?? repository));
      expect(section?.contains(link)).toBe(true);
    } else expect(link).toBeNull();
  }
}

test.each(projects)(
  "renderiza $slug em ordem editorial com dados do catálogo",
  (project: Project) => {
    const page = (
      <MemoryRouter>
        <ProjectPage project={project} />
      </MemoryRouter>
    );
    expect(renderToStaticMarkup(page)).toContain(project.summary);
    render(page);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(project.title);
    expect(screen.getByText(String(project.year), { selector: "time" })).toBeTruthy();
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    const required = [
      "Demonstração",
      "Contexto",
      "Desenvolvimento",
      "Tecnologias",
      "Resultado",
      ...(project.site || project.repository ? ["Acesso"] : []),
    ];
    expect(headings.filter((heading) => required.includes(heading))).toEqual(required);
    expect(
      within(screen.getByRole("region", { name: "Tecnologias" }))
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual(project.technologies);
    expectAccess(project);
    const caption = document.getElementById("demo-description");
    if (project.slug === "organizador-cli")
      expect(caption?.textContent).toContain("No terminal, informo o caminho");
    else expect(caption?.textContent).toContain(readProject(project).description);
    const videos = document.querySelectorAll("video");
    if ("video" in project.demo) {
      expect(videos).toHaveLength(1);
      expect(videos[0]?.getAttribute("src")).toBe(project.demo.video);
      fireEvent.error(videos[0]!);
    } else expect(videos).toHaveLength(0);
    expect(screen.getByRole("img").getAttribute("src")).toBe(project.cover);
  },
);

const site = "https://example.org/app";
const repository = "https://example.org/code";
test.each([
  { site, repository },
  { site, repository: undefined },
  { site: undefined, repository },
  { site: undefined, repository: undefined },
] as const)("valida ano e acesso com site $site e repositório $repository", (links) => {
  const project = { ...projects[0], year: 2024, ...links };
  render(
    <MemoryRouter>
      <ProjectPage project={project} />
    </MemoryRouter>,
  );
  expect(screen.getByText("2024", { selector: "time" }).getAttribute("datetime")).toBe("2024");
  expectAccess(project);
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

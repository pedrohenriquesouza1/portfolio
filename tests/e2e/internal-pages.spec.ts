import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../src/data/projects";
import { gerenciador } from "../../src/data/projects/gerenciador";
import { rodriPlanejados } from "../../src/data/projects/rodriplanejados";
import { home, internal, navigation } from "../../src/locales/pt-BR";

const routes = [
  { path: "/", title: home.title },
  { path: "/sobre", title: "Sobre Mim" },
  ...projects.map(({ slug, title, demo }) => ({
    path: `/projetos/${slug}`,
    title,
    video: "video" in demo,
  })),
];

async function ready(page: Page) {
  await page.waitForFunction(() => history.scrollRestoration === "manual");
}

for (const javaScriptEnabled of [false, true]) {
  test.describe(javaScriptEnabled ? "Com JavaScript" : "Sem JavaScript", () => {
    test.use({ javaScriptEnabled });
    for (const route of routes) {
      const { path, title } = route;
      test(`entrada direta e recarga de ${path}`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
          if (message.type() === "error") errors.push(message.text());
        });
        for (const reload of [false, true]) {
          const response = reload ? await page.reload() : await page.goto(path);
          expect(response?.status()).toBe(200);
          await expect(page).toHaveURL(path);
          if (javaScriptEnabled) await ready(page);
          await expect(page.locator("h1")).toHaveText(title);
          expect((await page.title()).toLowerCase()).toContain(title.toLowerCase());
          const canonical = `https://phsouza.dev${path}`;
          await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
            "href",
            canonical,
          );
          await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute(
            "content",
            canonical,
          );
          await expect(page.locator('head meta[name="twitter:card"]')).toHaveAttribute(
            "content",
            "summary_large_image",
          );
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
            ),
          ).toBe(true);
        }
        if ("video" in route && route.video) {
          const video = page.locator("video");
          await expect(video).toHaveJSProperty("controls", !javaScriptEnabled);
          await expect(video).toHaveAttribute("preload", "none");
          const button = page.locator("figure button");
          if (javaScriptEnabled) {
            await expect(button).toBeVisible();
          } else {
            await expect(button).toBeHidden();
            await expect(video).toHaveJSProperty("paused", true);
            await video.press("Space");
            await expect
              .poll(() => video.evaluate((el) => (el as HTMLVideoElement).currentTime))
              .toBeGreaterThan(0);
            await video.press("Space");
            await expect(video).toHaveJSProperty("paused", true);
          }
        }
        expect(errors).toEqual([]);
      });
    }

    for (const path of ["/projetos/ausente", "/ausente"]) {
      test(`404 com retorno à Home em ${path}`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        expect((await page.goto(path))?.status()).toBe(404);
        await expect(page.locator("main")).toHaveCount(1);
        await expect(page.locator("h1")).toHaveText(internal.missing);
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
        await page.getByRole("link", { name: internal.backHome }).click();
        await expect(page).toHaveURL("/");
        await expect(page.locator("h1")).toHaveText(home.title);
        expect(errors).toEqual([]);
      });
    }
  });
}

test("rotas inválidas no cliente usam a mesma página de erro", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  for (const path of ["/projetos/ausente", "/ausente"]) {
    await page.evaluate((url) => {
      history.pushState({ idx: history.length }, "", url);
      dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
    }, path);
    await expect(page).toHaveURL(path);
    await expect(page.locator("h1")).toHaveText(internal.missing);
    await expect(page.getByRole("link", { name: internal.backHome })).toHaveAttribute("href", "/");
    await page.goBack();
    await expect(page.locator("h1")).toHaveText(home.title);
  }
});

async function expectHeaderReturn(page: Page, id: string) {
  const mobile = page.viewportSize()?.width === 390;
  if (mobile) await page.getByRole("button", { name: navigation.open }).click();
  const link = page.locator(`#navigation a[href="/#${id}"]`);
  if (mobile) await link.click();
  else await link.press("Enter");
  await expect(page).toHaveURL("/#" + id);
  const section = page.locator("#" + id);
  await expect(section).toBeFocused();
  await expect(section).toHaveCSS("outline-style", "none");
  await expect(section.getByRole("heading", { level: 2 })).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Tab");
  await expect(page.locator("main :focus-visible")).toHaveCSS("outline-style", "solid");
}

for (const route of routes.slice(1)) {
  test(`foco na entrada de ${route.path}`, async ({ page }) => {
    await page.goto("/");
    await ready(page);
    await page.locator(`main a[href="${route.path}"]`).press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
    await expect(page.locator("h1")).toHaveText(route.title);
    await expectHeaderReturn(page, "projetos");
  });
}

for (const { id } of navigation.links.filter((link) => link.id !== "projetos")) {
  test(`retorna do Sobre pelo Header para #${id}`, async ({ page }) => {
    await page.goto("/sobre");
    await ready(page);
    await expectHeaderReturn(page, id);
  });
}

test("percorre os projetos na ordem editorial e volta à seção", async ({ page }) => {
  await page.goto("/projetos/" + projects[0].slug);
  await ready(page);
  for (const [index, project] of projects.entries()) {
    await expect(page.locator("h1")).toHaveText(project.title);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://phsouza.dev/projetos/${project.slug}`,
    );
    const link = page.getByRole("link", { name: internal.nextProject });
    const next = projects[index + 1];
    if (next) {
      await expect(link).toHaveAttribute("href", "/projetos/" + next.slug);
      await link.press("Enter");
      await expect(page.getByRole("main")).toBeFocused();
    } else await expect(link).toHaveCount(0);
  }
  await page.getByRole("link", { name: internal.backProjects }).click();
  await expect(page).toHaveURL("/#projetos");
  await expect(page.locator("#projetos")).toBeFocused();
});

test("vídeo respeita a redução de movimento e a pausa manual", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projetos/" + rodriPlanejados.slug);
  await ready(page);
  const video = page.locator("video");
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: internal.play }).press("Enter");
  await expect(video).toHaveJSProperty("paused", false);
  await page.getByRole("button", { name: internal.pause }).press("Space");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator("#project-tech").scrollIntoViewIfNeeded();
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", true);
});

test("falha do vídeo preserva capa, legenda e conteúdo", async ({ page }) => {
  const project = gerenciador;
  await page.route("**/*.mp4", (route) => route.abort());
  await page.goto("/projetos/" + project.slug);
  await ready(page);
  await page.locator("figure").scrollIntoViewIfNeeded();
  await expect(page.getByRole("status")).toHaveText(internal.unavailable);
  await expect(page.locator("figure img")).toHaveAttribute("src", project.cover);
  await expect(page.locator("figcaption")).toHaveText(project.demo.description);
  await expect(page.locator("h1")).toHaveText(project.title);
});

test("links do Sobre abrem os projetos por teclado e permitem voltar", async ({ page }) => {
  await page.goto("/sobre");
  await ready(page);
  for (const [name, slug, title] of [
    ["Gerenciador de Pedidos", "gerenciador", "Gerenciador de pedidos e recibos"],
    ["Ferramenta de Linha de Comando", "organizador-cli", "Organizador de documentos via CLI"],
  ] as const) {
    await page.getByRole("link", { name }).press("Enter");
    await expect(page).toHaveURL("/projetos/" + slug);
    await expect(page.locator("h1")).toHaveText(title);
    await expect(page.getByRole("main")).toBeFocused();
    await page.goBack();
    await expect(page).toHaveURL("/sobre");
    await expect(page.locator("h1")).toHaveText("Sobre Mim");
    await expect(page.getByRole("main")).toBeFocused();
  }
});

import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../src/data/projects";
import { technologies, studying } from "../../src/data/technologies";

const title = "Desenvolvedor de sites e ferramentas web.";

async function expectNoHorizontalOverflow(page: Page) {
  const { scrollWidth, clientWidth } = await page.locator("html").evaluate((root) => ({
    scrollWidth: root.scrollWidth,
    clientWidth: root.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
}

async function checkHome(page: Page) {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page).toHaveTitle(title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Desenvolvo sites e aplicações web a partir das necessidades de cada projeto, do planejamento à publicação.",
  );

  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  const heading = page.getByRole("main").getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText(title);
  await expect(heading).toHaveCSS("color", "rgb(241, 241, 240)");
  const width = page.viewportSize()?.width;
  if (width === 1350) {
    await expect(heading).toHaveCSS("font-size", "64px");
    await expect(heading).toHaveCSS("width", "1080px");
  }
  if (width === 390) {
    await expect(heading).toHaveCSS("font-size", "38px");
    const sideMargin = 20;
    const layout = await heading.evaluate((element) => {
      const bounds = (node: Element) => {
        const { left, width, right } = node.getBoundingClientRect();
        return { left, width, right };
      };
      return {
        innerWidth: window.innerWidth,
        clientWidth: document.documentElement.clientWidth,
        body: bounds(document.body),
        main: bounds(element.closest("main")!),
        h1: bounds(element),
      };
    });
    const { body, h1 } = layout;
    const diagnostic = `Medidas da Home em px: ${JSON.stringify(layout)}`;
    expect(h1.width, diagnostic).toBe(body.width - 2 * sideMargin);
    expect(h1.left - body.left, diagnostic).toBe(sideMargin);
    expect(body.right - h1.right, diagnostic).toBe(sideMargin);
  }
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(24, 25, 27)");
  await expectNoHorizontalOverflow(page);
}

test.describe("HTML pré-renderizado", () => {
  test.use({ javaScriptEnabled: false });

  test("entrega a Home sem JavaScript", async ({ page }) => {
    await checkHome(page);
    await expect(page.getByRole("navigation").getByRole("link")).toHaveCount(4);
    await expect(page.getByRole("article")).toHaveCount(projects.length);
    await expect(page.locator("#projetos > div")).toHaveCSS("opacity", "1");
    await expect(page.getByRole("contentinfo").getByRole("link")).toHaveCount(3);
  });
});

test("hidrata a Home sem erros", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" || /hydrat/i.test(message.text())) {
      errors.push(`${message.location().url} ${message.text()}`);
    }
  });

  await checkHome(page);
  // O ScrollRestoration ativa esse modo em um efeito após a montagem no cliente.
  await page.waitForFunction(() => history.scrollRestoration === "manual");
  expect(errors).toEqual([]);
});

test("contato preserva o foco, a rolagem e os canais do rodapé", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => history.scrollRestoration === "manual");
  const trigger = page.getByRole("button", { name: "Entre em contato comigo" });
  const modal = page.getByRole("dialog", { name: "Vamos conversar?" });
  const close = modal.getByRole("button", { name: "Fechar janela de contato" });
  const footer = page.getByRole("contentinfo");
  await trigger.focus();
  const before = await page.evaluate(() => scrollY);
  await page.keyboard.press("Enter");
  await expect(modal).toBeVisible();
  await expect(close).toBeFocused();
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  expect(page.context().pages()).toHaveLength(1);
  expect(new URL(page.url()).pathname).toBe("/");
  const links = modal.getByRole("link");
  const expected = [
    "https://www.linkedin.com/in/pedro-henrique-38146a381/",
    "https://github.com/pedrohenriquesouza1",
    "mailto:ph3781838@gmail.com",
  ];
  await expect(links).toHaveCount(3);
  await expect(links).toHaveText([
    /LinkedIn.*Conversar/,
    /GitHub.*Ver perfil/,
    /E-mail.*Enviar e-mail/,
  ]);
  for (const [i, href] of expected.entries()) {
    await expect(links.nth(i)).toHaveAttribute("href", href);
    await expect(footer.getByRole("link").nth(i)).toHaveAttribute("href", href);
  }
  await page.keyboard.press("Shift+Tab");
  await expect(links.last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await trigger.click();
  await close.click();
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(modal).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
});

test("menu e âncoras por teclado", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => history.scrollRestoration === "manual");
  const nav = page.getByRole("navigation", { name: "Principal" });
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  const mobile = page.viewportSize()?.width === 390;
  if (mobile) {
    await expect(nav).toBeHidden();
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await page.keyboard.press("Tab");
    await expect(nav.getByRole("link").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(nav).toBeHidden();
  }
  for (const id of ["sobre", "projetos", "tecnologias", "contato"]) {
    if (mobile) await toggle.click();
    const link = nav.locator(`a[href="/#${id}"]`);
    await expect(link).toBeVisible();
    await link.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`/#${id}`);
    if (mobile) await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(`#${id}`).getByRole("heading", { level: 2 })).toBeInViewport({
      ratio: 1,
    });
  }
});

test("ações da abertura e projetos com movimento reduzido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForFunction(() => history.scrollRestoration === "manual");
  const projects = page.getByRole("link", { name: "Ver projetos" });
  await expect(page.getByRole("link", { name: "Conversar no LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/pedro-henrique-38146a381/",
  );
  await projects.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#projetos");
  await expect(page.locator("#projetos")).toBeFocused();
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.locator("article img").first().hover();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Projetos selecionados" })).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL("/");
});

test("projetos e mídias locais sem IntersectionObserver", async ({ page }) => {
  await page.addInitScript(() => Reflect.deleteProperty(window, "IntersectionObserver"));
  await page.goto("/");
  await page.waitForFunction(() => history.scrollRestoration === "manual");
  await expect(page.getByRole("article")).toHaveCount(projects.length);
  await expect(page.locator("#projetos > div")).toHaveCSS("opacity", "1");
  await page.locator("#projetos").scrollIntoViewIfNeeded();
  await page.locator("#tecnologias").scrollIntoViewIfNeeded();
  await expect(page.locator("main img")).toHaveCount(
    projects.length + technologies.length + studying.length,
  );
  await expect
    .poll(() =>
      page.evaluate(() =>
        Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0),
      ),
    )
    .toBe(true);
});

test("preserva títulos, setas e acesso aos canais em janelas menores", async ({ page }, info) => {
  const narrow = info.project.name === "celular";
  await page.setViewportSize(narrow ? { width: 320, height: 240 } : { width: 768, height: 860 });
  await page.goto("/");
  await page.waitForFunction(() => history.scrollRestoration === "manual");
  await page.evaluate(() => document.fonts.ready);
  await expectNoHorizontalOverflow(page);
  const titles = page.locator("article h3");
  await expect(titles).toHaveCount(projects.length);
  expect(
    await titles.evaluateAll((headings) =>
      headings.every((heading) => {
        const range = document.createRange();
        range.selectNodeContents(heading.firstChild!);
        const arrow = heading.querySelector("svg")!.getBoundingClientRect();
        return (
          range.getBoundingClientRect().right < arrow.left &&
          arrow.right <= heading.getBoundingClientRect().right
        );
      }),
    ),
  ).toBe(true);
  const trigger = page.getByRole("button", { name: "Entre em contato comigo" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  if (narrow) expect(await dialog.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  await page.keyboard.press("Shift+Tab");
  const email = dialog.getByRole("link", { name: /Enviar e-mail/ });
  await expect(email).toBeFocused();
  await expect(email).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("cada card abre seu projeto pela capa ou pelo título", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#projetos article");
  const approved = [
    ["rodriplanejados", "RodriPlanejados"],
    ["gerenciador", "Gerenciador de pedidos e recibos"],
    ["organizador-cli", "Organizador de documentos via CLI"],
  ] as const;
  await expect(cards).toHaveCount(projects.length);
  await expect(cards.locator("h3")).toHaveText(projects.map(({ title }) => title));
  expect(projects.slice(0, approved.length).map(({ slug, title }) => [slug, title])).toEqual(
    approved,
  );
  for (const [index, { slug, title, demo }] of projects.entries()) {
    await page.waitForFunction(() => history.scrollRestoration === "manual");
    const card = cards.filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const link = card.getByRole("link");
    await expect(link).toHaveAttribute("href", `/projetos/${slug}`);
    if (page.viewportSize()?.width === 390) {
      await link.getByRole("heading").click();
    } else {
      await link.getByRole("img").click();
    }
    await expect(page).toHaveURL(`/projetos/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.getByRole("heading", { name: "Resultado", exact: true })).toBeVisible();
    if (index < approved.length) {
      await expect(page.locator("video")).toHaveAttribute(
        "src",
        `/images/projects/${slug}/${slug}-demo.mp4`,
      );
    } else if ("video" in demo) {
      await expect(page.locator("video")).toHaveAttribute("src", demo.video);
    }
    await page.goBack();
    await expect(page).toHaveURL("/");
  }
});

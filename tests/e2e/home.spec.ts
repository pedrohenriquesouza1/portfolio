import { expect, test, type Page } from "@playwright/test";

const title = "Desenvolvedor de sites e ferramentas web.";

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
    await expect(heading).toHaveCSS("width", "350px");
  }
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(24, 25, 27)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

test.describe("HTML pré-renderizado", () => {
  test.use({ javaScriptEnabled: false });

  test("entrega a Home sem JavaScript", async ({ page }) => {
    await checkHome(page);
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

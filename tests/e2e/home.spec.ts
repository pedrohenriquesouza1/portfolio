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

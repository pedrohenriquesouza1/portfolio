import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import HomePage from "../src/pages/HomePage";

afterEach(cleanup);

test("a Home apresenta o título aprovado como único h1 e título do documento", () => {
  render(<HomePage />);

  const title = "Desenvolvedor de sites e ferramentas web.";
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(title);
  expect(document.title).toBe(title);
});

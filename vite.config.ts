import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ isPreview, mode }) => {
  // Somente o preview do build pronto dispensa o roteador. A pré-renderização usa o plugin.
  if (isPreview && mode === "static") return { appType: "mpa" };

  return { plugins: [tailwindcss(), reactRouter()] };
});

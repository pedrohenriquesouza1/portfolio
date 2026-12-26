import { globSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, normalizePath, type Plugin } from "vite";

const previewPrerenderedPages: Plugin = {
  name: "preview-prerendered-pages",
  configurePreviewServer(server) {
    const cwd = resolve(server.config.root, server.config.build.outDir);
    const pages = globSync("*/**/index.html", { cwd }).map(
      (file) => "/" + normalizePath(dirname(file)),
    );

    server.middlewares.use((req, _res, next) => {
      // O preview MPA procura index.html apenas quando o caminho termina em barra.
      const path = req.url?.split("?")[0];
      if (path && pages.includes(path)) {
        req.url = req.url?.replace(path, `${path}/`);
      }
      next();
    });
  },
};

export default defineConfig(({ isPreview, mode }) => {
  // Somente o preview do build pronto dispensa o roteador. A pré-renderização usa o plugin.
  if (isPreview && mode === "static") return { appType: "mpa", plugins: [previewPrerenderedPages] };

  return { plugins: [tailwindcss(), reactRouter()] };
});

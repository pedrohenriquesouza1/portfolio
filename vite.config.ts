import { globSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, normalizePath, type Plugin } from "vite";

const previewPrerenderedPages: Plugin = {
  name: "preview-prerendered-pages",
  configurePreviewServer(server) {
    const cwd = resolve(server.config.root, server.config.build.outDir);
    const html = new Set(globSync("**/*.html", { cwd }).map((file) => "/" + normalizePath(file)));
    const missing = readFileSync(resolve(cwd, "404.html"));

    server.middlewares.use((req, _res, next) => {
      // O preview MPA procura index.html apenas quando o caminho termina em barra.
      const path = req.url?.split("?")[0];
      if (path && html.has(`${path}/index.html`)) {
        req.url = req.url?.replace(path, `${path}/`);
      }
      next();
    });

    // Após a resolução de arquivos estáticos e índices pelo Vite.
    return () => {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split("?")[0];
        if (
          !path ||
          !req.headers.accept?.includes("text/html") ||
          (path !== "/404.html" && html.has(path))
        ) {
          return next();
        }
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(missing);
      });
    };
  },
};

export default defineConfig(({ isPreview, mode }) => {
  // Somente o preview do build pronto dispensa o roteador. A pré-renderização usa o plugin.
  if (isPreview && mode === "static") return { appType: "mpa", plugins: [previewPrerenderedPages] };

  return { plugins: [tailwindcss(), reactRouter()] };
});

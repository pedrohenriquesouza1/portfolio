import { glob, rename, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { projects } from "./src/data/projects";
import { siteOrigin } from "./src/data/site";

const publicPaths = ["/", "/sobre", ...projects.map(({ slug }) => `/projetos/${slug}`)];

export default {
  appDirectory: "src",
  ssr: false,
  prerender: [...publicPaths, "/404"],
  async buildEnd({ reactRouterConfig }) {
    const client = join(reactRouterConfig.buildDirectory, "client");
    await rename(join(client, "404/index.html"), join(client, "404.html"));
    const urls = publicPaths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`);
    await writeFile(
      join(client, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    );
    for await (const file of glob("**/.DS_Store", { cwd: client })) {
      await unlink(join(client, file));
    }
  },
} satisfies Config;

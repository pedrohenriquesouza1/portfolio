import { rename } from "node:fs/promises";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { projects } from "./src/data/projects";

export default {
  appDirectory: "src",
  ssr: false,
  prerender: ["/", "/sobre", "/404", ...projects.map(({ slug }) => `/projetos/${slug}`)],
  async buildEnd({ reactRouterConfig }) {
    const client = join(reactRouterConfig.buildDirectory, "client");
    await rename(join(client, "404/index.html"), join(client, "404.html"));
  },
} satisfies Config;

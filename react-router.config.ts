import type { Config } from "@react-router/dev/config";
import { projects } from "./src/data/projects";

export default {
  appDirectory: "src",
  ssr: false,
  prerender: ["/", "/sobre", ...projects.map(({ slug }) => `/projetos/${slug}`)],
} satisfies Config;

import type { Project } from "../../types/project";

export const organizador = {
  slug: "organizador-cli",
  repository: "https://github.com/pedrohenriquesouza1/organizador-cli",
  year: 2026,
  technologies: ["TypeScript", "Node.js", "Inquirer", "Chalk", "Jest"],
  demo: {
    aspectRatio: "800 / 458",
    video: "/images/projects/organizador-cli/organizador-cli-demo.mp4",
  },
  title: "Organizador de documentos via CLI",
  summary:
    "Uma ferramenta de terminal para separar certidões e outros documentos de família por ramo materno ou paterno.",
  cover: "/images/projects/organizador-cli/previa.svg",
  alt: "Prévia ilustrativa da escolha entre os ramos materno e paterno no terminal.",
} satisfies Project;

import type { Project } from "../../types/project";

export const rodriPlanejados = {
  slug: "rodriplanejados",
  year: 2026,
  technologies: ["React", "Tailwind CSS", "Vite", "TypeScript"],
  demo: {
    video: "/images/projects/rodriplanejados/rodriplanejados-demo.mp4",
    aspectRatio: "1152 / 792",
    description: "Percorrer os ambientes e abrir a galeria.",
  },
  site: "https://rodriplanejados.com.br", //MANTER ESSA URL (retirar comentário depois). TAMBÉM faça o commit dela no final
  title: "RodriPlanejados",
  summary:
    "O site reúne projetos de móveis planejados por ambiente e permite pedir um orçamento pelo WhatsApp.",
  cover: "/images/projects/rodriplanejados/capa.webp",
  alt: "Página inicial com sala de estar, painel de madeira e botão de conversa pelo WhatsApp.",
} satisfies Project;

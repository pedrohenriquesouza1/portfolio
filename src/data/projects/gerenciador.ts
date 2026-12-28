import type { Project } from "../../types/project";

export const gerenciador = {
  slug: "gerenciador",
  site: "https://gestao-revendedora.vercel.app/",
  repository: "https://github.com/pedrohenriquesouza1/gestao-revendedora",
  year: 2026,
  technologies: ["JavaScript", "localStorage", "jsPDF", "jsPDF-AutoTable"],
  demo: {
    video: "/images/projects/gerenciador/gerenciador-demo.mp4",
    aspectRatio: "800 / 704",
    description:
      "Adicionar um produto, informar parcelas e primeira cobrança, confirmar a venda e exibir o PDF com vencimentos.",
  },
  title: "Gerenciador de pedidos e recibos",
  summary:
    "Uma ferramenta para registrar pedidos, definir parcelas e gerar recibos em PDF com as datas de vencimento.",
  cover: "/images/projects/gerenciador/previa.svg",
  alt: "Prévia ilustrativa de um formulário de cadastro de produto.",
} satisfies Project;

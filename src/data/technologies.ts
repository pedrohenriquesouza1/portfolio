export const technologies = [
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "React", icon: "react" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS", icon: "css3" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github", monochrome: true },
  { name: "Vite", icon: "vitejs" },
] as const;
export const studying = [
  { name: "Node.js", icon: "nodejs" },
  { name: "Express", icon: "express", monochrome: true },
] as const;

const projectIcons = [
  ...technologies,
  ...studying,
  { name: "localStorage", icon: "storage" },
  { name: "jsPDF", icon: "pdf" },
  { name: "jsPDF-AutoTable", icon: "table" },
  { name: "Inquirer", icon: "prompt" },
  { name: "Chalk", icon: "chalk" },
  { name: "Jest", icon: "jest" },
] as const;

export const projectTechnologies = projectIcons.map(({ name }) => name);
export const technologyIcons = new Map(projectIcons.map((item) => [item.name, item]));

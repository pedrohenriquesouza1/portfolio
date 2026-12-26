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

export const projectTechnologies = [
  ...technologies.map(({ name }) => name),
  ...studying.map(({ name }) => name),
  "localStorage",
  "jsPDF",
  "jsPDF-AutoTable",
  "Inquirer",
  "Chalk",
  "Jest",
] as const;

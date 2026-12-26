import type { Project } from "../types/project";

const documents = import.meta.glob<string>("./projects/content/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export function readProject(
  project: Project,
  source = documents[`./projects/content/${project.slug}.md`],
) {
  const { slug, demo } = project;
  if (!source?.trim()) throw new Error(`${slug}: Markdown ausente`);
  const text = source.replaceAll("\r\n", "\n").trim();
  // Só a seção inicial marcada como demonstração pode virar legenda.
  const body = text.replace(/^<!-- demo -->\n/, "");
  const [before, result, extra] = body.split(/^<!--[ \t]*tecnologias[ \t]*-->[ \t]*$/m);
  if (
    !before ||
    !result ||
    extra !== undefined ||
    body.includes("<!-- demo -->") ||
    /^ {0,3}#(?:[ \t]|$)/m.test(text)
  ) {
    throw new Error(`${slug}: verifique o título e os marcadores de demonstração e tecnologias`);
  }

  const heading = /(?=^##[ \t]+)/m;
  const sections = before.trim().split(heading);
  const allSections = [...sections, ...result.trim().split(heading)];
  let description = "description" in demo ? demo.description : undefined;
  if (body !== text)
    description = sections
      .shift()
      ?.replace(/^##[^\n]*\n?/, "")
      .trim();

  if (
    sections.length < 2 ||
    !allSections.every((section) => /^##[ \t]+\S.*\n\s*\S/.test(section))
  ) {
    throw new Error(`${slug}: seções ou posição do marcador de tecnologias inválidas`);
  }
  if (!description) throw new Error(`${slug}: descrição da demonstração ausente`);
  if ("gif" in demo && !description.includes(`(${demo.gif})`)) {
    throw new Error(`${slug}: a demonstração deve referenciar ${demo.gif}`);
  }

  return {
    description,
    story: sections.join(""),
    result: result.trim(),
  };
}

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
  const [before, result, extra] = text.split(/^<!--[ \t]*tecnologias[ \t]*-->[ \t]*$/m);
  if (!before || !result || extra !== undefined || /^#\s/m.test(text)) {
    throw new Error(`${slug}: verifique o título e o marcador de tecnologias`);
  }

  // Dois h2 antes da lista, além da demonstração opcional, e um h2 depois.
  const sections = before.trim().split(/(?=^##[ \t]+)/m);
  const introduction = sections.length === 3 ? sections.shift() : undefined;
  if (
    sections.length !== 2 ||
    !sections.every((section) => /^##[ \t]+.+\n\s*\S/.test(section)) ||
    !/^##[ \t]+.+\n\s*\S/.test(result.trim()) ||
    result.match(/^##[ \t]+/gm)?.length !== 1
  ) {
    throw new Error(`${slug}: seções ou posição do marcador de tecnologias inválidas`);
  }
  const description =
    introduction?.replace(/^##[^\n]*\n/, "").trim() ||
    ("description" in demo ? demo.description : undefined);
  if (!description) throw new Error(`${slug}: descrição da demonstração ausente`);
  if ("gif" in demo && !description?.includes(`(${demo.gif})`)) {
    throw new Error(`${slug}: a demonstração deve referenciar ${demo.gif}`);
  }

  return {
    description,
    story: sections.join(""),
    result: result.trim(),
  };
}

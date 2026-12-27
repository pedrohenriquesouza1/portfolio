import type { projectTechnologies } from "../data/technologies";

export interface ProjectPreview {
  slug: string;
  title: string;
  summary: string;
  cover: string;
  alt: string;
}

export interface Project extends ProjectPreview {
  year: number;
  technologies: readonly (typeof projectTechnologies)[number][];
  demo:
    | { gif: `/images/projects/${string}.gif`; alt: string }
    | { description: string }
    | {
        video: `/videos/${string}.mp4` | `/images/projects/${string}.mp4`;
        aspectRatio?: `${number} / ${number}`;
        description?: string;
      };
  site?: `https://${string}`;
  repository?: `https://${string}`;
}

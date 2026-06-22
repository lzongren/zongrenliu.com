export type ProjectStatus =
  | "Exploratory"
  | "In progress"
  | "Maintained"
  | "Archived";

export type Project = {
  name: string;
  summary: string;
  status: ProjectStatus;
  technologies: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  relatedWriting?: string[];
  featured?: boolean;
};

export const projects: Project[] = [];

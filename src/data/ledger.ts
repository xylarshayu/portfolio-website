export interface LedgerProject {
  id: string;
  name: string;
  summary: string;
  status: string;
}

export interface LedgerArticle {
  slug: string;
  title: string;
  summary: string;
  status: "Draft" | "Published";
  projectIds: string[];
}

export const projects: LedgerProject[] = [
  {
    id: "present-plan",
    name: "Present / Present-plan",
    summary:
      "A local format for reviewing implementation plans as self-contained HTML documents.",
    status: "In use",
  },
];

export const articles: LedgerArticle[] = [
  {
    slug: "present-plan",
    title: "Present-plan: implementation plans you can inspect",
    summary:
      "Why an implementation plan works better when it is a local, visual document you can review and annotate.",
    status: "Draft",
    projectIds: ["present-plan"],
  },
  {
    slug: "my-agentic-coach",
    title: "My Agentic Coach",
    summary:
      "Notes from an ongoing experiment in using agents for planning, continuity, and following through.",
    status: "Draft",
    projectIds: [],
  },
];

export const projectById = new Map(projects.map((project) => [project.id, project]));

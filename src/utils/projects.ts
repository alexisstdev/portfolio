import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export const getSortedProjects = async () => {
  const projects = await getCollection("projects");

  return projects.sort((a, b) => a.data.order - b.data.order);
};

export const projectHref = (id: string) => `/project/${id}`;

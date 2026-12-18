import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export async function getProjects(
    kind: Project["data"]["kind"],
): Promise<Project[]> {
    const projects = await getCollection(
        "projects",
        ({ data }) => !data.draft && data.kind === kind,
    );

    return projects.sort((a, b) => a.data.order - b.data.order);
}

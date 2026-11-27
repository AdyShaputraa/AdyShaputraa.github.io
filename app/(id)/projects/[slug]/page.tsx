import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectScaffold } from "@/components/project-scaffold";
import { getProject, getSiteCopy } from "@/content";
import { projectSlugs } from "@/content/types";
import { buildPageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject("id", slug);
  if (!project) return {};

  const copy = getSiteCopy("id");

  return buildPageMetadata({
    locale: "id",
    path: `/projects/${project.slug}`,
    title: `${project.title} | Ady Shaputra`,
    description: copy.metadata.description,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject("id", slug);
  if (!project) notFound();

  return (
    <ProjectScaffold locale="id" project={project} copy={getSiteCopy("id")} />
  );
}

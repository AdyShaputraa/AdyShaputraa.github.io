import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project-detail";
import { getProject, getSiteCopy } from "@/content";
import { projectSlugs } from "@/content/types";
import { buildPageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject("id", slug);
  if (!project) return {};

  return buildPageMetadata({
    locale: "id",
    path: `/projects/${project.slug}`,
    title: project.title,
    description: project.tagline,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject("id", slug);
  if (!project) notFound();

  return (
    <ProjectDetail
      locale="id"
      project={project}
      nextProject={getProject("id", project.nextProject)}
      copy={getSiteCopy("id")}
    />
  );
}

import { notFound } from "next/navigation";
import { site } from "../../../content/site";
import { projectProps } from "../../../lib/detailProps";
import ProjectDetail from "../../../components/ProjectDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return site.pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = site.pages.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.card?.summary || site.tagline };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const props = projectProps(slug);
  if (!props) notFound();
  return <ProjectDetail {...props} />;
}

import { notFound } from "next/navigation";
import { site } from "../../../content/site";
import { readSections } from "../../../lib/markdown";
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
  const i = site.pages.findIndex((x) => x.slug === slug);
  const p = site.pages[i];
  const md = p && readSections("projects", slug);
  if (!p || !md) notFound();

  const n = site.pages[i + 1];
  const next = n
    ? { href: `/projects/${n.slug}/`, label: site.nextLink.label, title: n.title }
    : { href: "/projects/", label: site.nextLink.lastLabel, title: site.nextLink.lastTitle, lang: "en" };

  return (
    <ProjectDetail
      title={p.title}
      kind={p.kind}
      period={p.period}
      introHtml={md.intro}
      sections={md.sections}
      next={next}
    />
  );
}

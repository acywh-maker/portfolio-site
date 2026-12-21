import { notFound } from "next/navigation";
import { site } from "../../../content/site";
import { readSections } from "../../../lib/markdown";
import ProjectDetail from "../../../components/ProjectDetail";

// 과제 제출용 6단계 케이스 페이지. 하위 페이지와 같은 틀을 써요.
export const dynamicParams = false;

export function generateStaticParams() {
  return site.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = site.projects.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.summary };
}

export default async function CasePage({ params }) {
  const { slug } = await params;
  const i = site.projects.findIndex((x) => x.slug === slug);
  const p = site.projects[i];
  const md = p && readSections("cases", slug);
  if (!p || !md) notFound();
  const n = site.projects[(i + 1) % site.projects.length];
  const m = site.caseMeta;

  return (
    <ProjectDetail
      title={p.title}
      kind={`${site.caseLabel} ${p.no} · ${p.kind}`}
      period={p.period}
      intro={
        <>
          <p>{p.summary}</p>
          <ul>
            <li>{m.role}: {p.role}</li>
            <li>{m.tools}: {p.tools}</li>
          </ul>
        </>
      }
      sections={md.sections}
      next={{ href: `/cases/${n.slug}/`, label: site.caseNext, title: n.title }}
    />
  );
}

import { notFound } from "next/navigation";
import { site } from "../../../content/site";
import { caseProps } from "../../../lib/detailProps";
import ProjectDetail from "../../../components/ProjectDetail";

// 과제 제출용 6단계 케이스 주소. 내용은 /projects/<slug>/ 와 같아요.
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
  const props = caseProps(slug);
  if (!props) notFound();
  return <ProjectDetail {...props} />;
}

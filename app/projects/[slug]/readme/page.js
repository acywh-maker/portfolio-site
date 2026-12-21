import { notFound } from "next/navigation";
import { site } from "../../../../content/site";
import { readmeProps } from "../../../../lib/detailProps";
import ProjectDetail from "../../../../components/ProjectDetail";

// 6단계 케이스가 있는 프로젝트(완결각, 냅다)의 GitHub README 옮긴 글. 케이스의 '링크' 칸에서 이어져요.
export const dynamicParams = false;

export function generateStaticParams() {
  return site.pages.filter((p) => p.case).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = site.pages.find((x) => x.slug === slug);
  return { title: p && `${p.title} ${site.detail.readmeTitle}` };
}

export default async function ReadmePage({ params }) {
  const { slug } = await params;
  const props = readmeProps(slug);
  if (!props) notFound();
  return <ProjectDetail {...props} />;
}

import { site } from "../content/site";
import { readSections } from "./markdown";

// 하위 페이지에 넘길 값을 site.js 와 md 에서 모아요. 글은 모두 content/ 에 있어요.
const M = site.detail.meta;

// "웅진씽크빅 기업 과제, 2인" → 종류 "웅진씽크빅 기업 과제", 기간, 인원 "2인" 순서
function kindRows(kind, period) {
  const m = (kind || "").match(/^(.*?),\s*(\d+인)$/);
  const rows = [];
  if (kind) rows.push({ label: M.kind, value: m ? m[1] : kind });
  if (period) rows.push({ label: M.period, value: period });
  if (m) rows.push({ label: M.people, value: m[2] });
  return rows;
}

const imageOf = (p) => {
  if (p.card?.image) return { src: p.card.image, alt: p.card.alt };
  const t = site.projectsPage.timeline.find((e) => e.slug === p.slug);
  return t?.image ? { src: t.image, alt: t.alt || "" } : null;
};

// 결과 한 줄: 케이스형만. 카드의 note(성과) 또는 수상 기록.
const RESULT_SLUGS = ["reading", "green", "lion", "naru"];
const resultOf = (p) => {
  if (!RESULT_SLUGS.includes(p.slug)) return null;
  const t = site.projectsPage.timeline.find((e) => e.slug === p.slug);
  return p.card?.note || t?.award || null;
};

function nextOf(list, i, base) {
  const n = list[i + 1];
  return n ? { href: `${base}${n.slug}/`, title: n.title } : { href: "/projects/#list", last: true };
}

// /projects/<slug>/ : 6단계 케이스가 있으면(완결각, 냅다) 케이스 글을, 없으면 프로젝트 글을 보여 줘요.
export function projectProps(slug) {
  const i = site.pages.findIndex((x) => x.slug === slug);
  const p = site.pages[i];
  if (!p) return null;
  const c = p.case && site.projects.find((x) => x.slug === p.case);
  if (c) {
    const md = readSections("cases", c.slug);
    if (!md) return null;
    return {
      title: p.title,
      meta: [
        ...kindRows(p.kind, p.period),
        { label: M.role, value: c.role },
        { label: M.tools, value: c.tools },
      ],
      intro: c.summary,
      image: imageOf(p),
      sections: md.sections,
      next: nextOf(site.pages, i, "/projects/"),
    };
  }
  const md = readSections("projects", slug);
  if (!md) return null;
  const r = resultOf(p);
  return {
    title: p.title,
    meta: [
      ...kindRows(p.kind, p.period),
      ...md.meta,
      ...(r ? [{ label: M.result, value: r, strong: true }] : []),
    ],
    introHtml: md.intro,
    image: imageOf(p),
    sections: md.sections,
    next: nextOf(site.pages, i, "/projects/"),
  };
}

// /projects/<slug>/readme/ : 케이스가 있는 프로젝트의 GitHub README 옮긴 글.
export function readmeProps(slug) {
  const p = site.pages.find((x) => x.slug === slug && x.case);
  const md = p && readSections("projects", slug);
  if (!md) return null;
  return {
    title: `${p.title} ${site.detail.readmeTitle}`,
    meta: [...kindRows(p.kind, p.period), ...md.meta],
    introHtml: md.intro,
    image: null,
    sections: md.sections,
    next: { href: `/projects/${p.slug}/`, title: p.title },
  };
}

// /cases/<slug>/ : 과제 제출용 6단계 케이스 주소. 내용은 /projects/<slug>/ 와 같아요.
export function caseProps(caseSlug) {
  const p = site.pages.find((x) => x.case === caseSlug);
  return p ? projectProps(p.slug) : null;
}

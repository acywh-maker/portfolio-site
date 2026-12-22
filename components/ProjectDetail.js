import Link from "next/link";
import Nav from "./Nav";
import DetailToc from "./DetailToc";
import PageStyle from "../lib/pageStyle";
import { asset } from "../lib/asset";
import { site } from "../content/site";

// 프로젝트 하위 페이지 틀 (시안 B: 왼쪽 고정 목차 + 오른쪽 본문).
// 모양을 바꿀 때는 이 파일, components/DetailToc.js, styles/pages/detail.css 만 고치면 돼요.
// meta: 왼쪽 정보 목록 [{label, value(html), strong}], introHtml: 마크다운 소개, intro: 직접 넘기는 소개(문자열)
// sections: [{id, no, tocHtml, titleHtml, html}], image: {src, alt} 또는 없음, next: {href, title, last}
const L = site.detail;

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
);
const Back = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12H4M11 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default function ProjectDetail({ title, meta = [], introHtml, intro, image, sections, next }) {
  return (
    <>
      <PageStyle name="detail" />
      <Nav current="projects" />
      <main>
        <article className="b">
          <header className="bt">
            <h1>{title}</h1>
          </header>
          <div className="bg">
            <aside className="sd">
              {meta.length > 0 && (
                <dl className="mt">
                  {meta.map((m, i) => (
                    <div key={i} className={m.strong ? "mr" : undefined}>
                      <dt>{m.label}</dt>
                      <dd dangerouslySetInnerHTML={{ __html: m.value }} />
                    </div>
                  ))}
                </dl>
              )}
              <div className="tw">
                <nav className={`toc${sections.length > 7 ? " many" : ""}`} aria-label={L.tocLabel}>
                  <ol>
                    {sections.map((s) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`}>
                          <span className="no">{s.no}</span>
                          <span className="tl" dangerouslySetInnerHTML={{ __html: s.tocHtml }} />
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
              {next && (
                <Link className="sn" href={next.href}>
                  {next.last ? (
                    <b>{L.back}</b>
                  ) : (
                    <>
                      {L.nextPrefix} <b>{next.title}</b>
                    </>
                  )}
                  <Arrow />
                </Link>
              )}
            </aside>
            <div className="mc">
              <div className={`op${image ? "" : " noimg"}`}>
                {introHtml ? (
                  <div className="in" dangerouslySetInnerHTML={{ __html: introHtml }} />
                ) : (
                  <div className="in">
                    <p>{intro}</p>
                  </div>
                )}
                {image && <img src={asset(image.src)} alt={image.alt || ""} />}
              </div>
              {sections.map((s) => (
                <section className="bs" id={s.id} aria-labelledby={`t-${s.id}`} key={s.id}>
                  <h2 id={`t-${s.id}`} tabIndex={-1}>
                    <small>{s.no}</small>
                    <span dangerouslySetInnerHTML={{ __html: s.titleHtml }} />
                  </h2>
                  <div className="md" dangerouslySetInnerHTML={{ __html: s.html }} />
                </section>
              ))}
            </div>
          </div>
        </article>
        <Link className="bk" href="/projects/#list">
          <Back />
          {L.back}
        </Link>
        {next && (
          <Link className="nx" href={next.href}>
            <span>
              <small>{next.last ? L.back : site.nextLink.label}</small>
              {next.last ? <span lang="en">{site.nextLink.lastTitle}</span> : next.title}
            </span>
            <Arrow />
          </Link>
        )}
      </main>
      <DetailToc fallbackLabel={L.table} />
    </>
  );
}

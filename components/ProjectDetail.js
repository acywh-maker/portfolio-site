import Link from "next/link";
import Nav from "./Nav";
import PageStyle from "../lib/pageStyle";
import { ArrowRight } from "./Icons";

// 프로젝트 하위 페이지 틀. 모양을 바꿀 때는 이 파일과 styles/pages/detail.css 만 고치면 돼요.
// introHtml 은 마크다운에서 만든 첫 소개, intro 는 직접 넘기는 소개(케이스 페이지)예요.
export default function ProjectDetail({ title, kind, period, introHtml, intro, sections, next }) {
  return (
    <>
      <PageStyle name="detail" />
      <Nav current="projects" />
      <main>
        <header className="pt">
          <h1>{title}</h1>
          <div className="ig">
            <p className="kd">
              {kind}
              {period && <span>{period}</span>}
            </p>
            {introHtml ? (
              <div className="in" dangerouslySetInnerHTML={{ __html: introHtml }} />
            ) : (
              <div className="in">{intro}</div>
            )}
          </div>
        </header>
        {sections.map((s, i) => (
          <section className="rs" key={i}>
            <h2 dangerouslySetInnerHTML={{ __html: s.titleHtml }} />
            <div className="md" dangerouslySetInnerHTML={{ __html: s.html }} />
          </section>
        ))}
        {next && (
          <Link className="nx" href={next.href}>
            <span>
              <small>{next.label}</small>
              {next.lang ? <span lang={next.lang}>{next.title}</span> : next.title}
            </span>
            <ArrowRight />
          </Link>
        )}
      </main>
    </>
  );
}

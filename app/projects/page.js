import { Fragment } from "react";
import Link from "next/link";
import { site } from "../../content/site";
import { asset } from "../../lib/asset";
import PageStyle from "../../lib/pageStyle";
import Nav from "../../components/Nav";
import DateRoller from "../../components/DateRoller";
import { ArrowUpRight } from "../../components/Icons";

const page = site.projectsPage;
const DIGITS = [..."0123456789"];

export const metadata = { title: page.title, description: site.tagline };

// 왼쪽 큰 날짜. 처음엔 맨 위 일의 날짜를 보여 주고, 내려 읽으면 DateRoller 가 굴려요.
function Odometer({ date }) {
  return (
    <p className="od" aria-hidden="true">
      {[...date].map((c, i) =>
        c === "." ? (
          <span key={i}>.</span>
        ) : (
          <span key={i}>
            <i style={{ transform: `translateY(-${c}em)` }}>
              {DIGITS.map((n) => <b key={n}>{n}</b>)}
            </i>
          </span>
        )
      )}
    </p>
  );
}

function Entry({ e, first }) {
  if (!e.title) {
    return (
      <section className={`e4 now${first ? " on" : ""}`} data-d={e.date}>
        <p className="ld">{e.lead}</p>
        <p>{e.text}</p>
      </section>
    );
  }
  const head = (
    <>
      <img src={asset(e.image)} alt="" />
      <h2>
        {e.title}
        {e.slug && <ArrowUpRight className="la" width={2} />}
      </h2>
    </>
  );
  return (
    <section className="e4" data-d={e.date}>
      {e.slug ? (
        <Link className="el" href={`/projects/${e.slug}/`} aria-label={`${e.title}, ${page.detailLabel}`}>
          {head}
        </Link>
      ) : (
        head
      )}
      <p className="m">
        {e.period}
        <br />
        {e.kind}
      </p>
      <p>{e.text}</p>
      {e.award && <p className="aw">{e.award}</p>}
    </section>
  );
}

function Card({ c, href }) {
  const body = (
    <>
      <img src={asset(c.image)} alt={c.alt} />
      <div className="cp">
        <h3>{c.title}</h3>
        <div className="mo">
          <div>
            <p className="k">
              {c.kind}
              {c.period && <span>{c.period}</span>}
            </p>
            <p className="s">{c.summary}</p>
            {c.note && <p className="w">{c.note}</p>}
          </div>
        </div>
      </div>
    </>
  );
  const cls = c.light ? "cr lt" : "cr";
  if (!href) {
    return (
      <div className={cls} tabIndex={0}>
        {body}
      </div>
    );
  }
  return (
    <Link className={cls} href={href} aria-label={`${c.title}, ${page.detailLabel}`}>
      {body}
      <i className="ar">
        <ArrowUpRight />
      </i>
    </Link>
  );
}

export default function ProjectsPage() {
  const bySlug = Object.fromEntries(site.pages.map((p) => [p.slug, p]));
  return (
    <>
      <PageStyle name="projects" />
      <Nav current="projects" />
      <main className="v v4">
        <div className="dp">
          <div className="dl">
            <h1 lang="en">{page.title}</h1>
            <Odometer date={page.timeline[0].date} />
          </div>
          <div className="es4">
            {page.timeline.map((e, i) => (
              <Entry key={e.date} e={e} first={i === 0} />
            ))}
          </div>
        </div>
        {page.groups.map((g, gi) => (
          <Fragment key={g.title}>
            <div className="gh" id={gi === 0 ? "list" : undefined}>
              <h2>{g.title}</h2>
              {g.note && <p>{g.note}</p>}
            </div>
            <div className={g.size === 4 ? "c4" : "c3"}>
              {g.items.map((k) => {
                const p = bySlug[k];
                if (p) {
                  const c = { ...p.card, title: p.title, kind: p.kind, period: p.period };
                  return <Card key={k} c={c} href={`/projects/${k}/`} />;
                }
                return <Card key={k} c={site.extraCards[k]} />;
              })}
            </div>
          </Fragment>
        ))}
      </main>
      <DateRoller />
    </>
  );
}

import { site } from "../content/site";
import { asset } from "../lib/asset";
import PageStyle from "../lib/pageStyle";
import Nav from "../components/Nav";
import HomeScenes from "../components/HomeScenes";

const h = site.home;

function Words({ words }) {
  return (
    <div className="wd">
      {words.map((w) => <span key={w}>{w}</span>)}
    </div>
  );
}

function Figure({ f }) {
  let pic;
  if (f.napda) {
    pic = (
      <div className="bx np">
        {f.napda.map((n) => <img key={n.image} src={asset(n.image)} alt={n.alt} />)}
      </div>
    );
  } else if (f.placeholder) {
    pic = <div className="bx q">{f.placeholder}</div>;
  } else if (f.hoverImage) {
    // 평소엔 image, 마우스를 올리면 hoverImage 로 바뀌어요
    pic = (
      <div className="sw">
        <img src={asset(f.image)} alt={f.alt} />
        <img className="hv" src={asset(f.hoverImage)} alt="" aria-hidden="true" />
      </div>
    );
  } else if (f.imageMobile) {
    pic = (
      <picture>
        <source media="(max-width:800px)" srcSet={asset(f.imageMobile)} />
        <img src={asset(f.image)} alt={f.alt} />
      </picture>
    );
  } else {
    pic = <img src={asset(f.image)} alt={f.alt} />;
  }
  return (
    <figure className={f.big ? "big" : ""} style={{ "--x": f.x, "--y": f.y, "--fw": f.w }}>
      <figcaption>{f.title}</figcaption>
      {pic}
      {f.text && <p>{f.text}</p>}
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <PageStyle name="home" />
      <Nav items={["projects", "about"]} />
      <h1 className="sr">{site.tagline}</h1>
      <div className="st">
        <div className="sv">
          <div className="hero" aria-hidden="true">
            <div className="ly l1">
              <canvas data-c="--d .2" />
              <Words words={h.outside.words} />
              <p className="cap">{h.outside.caption}</p>
            </div>
            <div className="ly l2">
              <canvas data-c="--w .4" />
              <Words words={h.inside.words} />
              <p className="cap">{h.inside.caption}</p>
            </div>
          </div>
          <div className="gs" aria-hidden="true" />
          <section className="big1">
            <p>
              {h.statement.map((line, i) => (
                <span className="ln" key={i}>
                  <span>
                    {line.map((seg, j) => (typeof seg === "string" ? seg : <em key={j}>{seg.em}</em>))}
                  </span>
                </span>
              ))}
            </p>
          </section>
        </div>
      </div>
      <section className="hz" id="p" aria-label={h.projectsLabel}>
        <div className="hp">
          <h2 className="pt" lang="en"><span>{h.projectsTitle}</span></h2>
          <div className="tr">
            {h.figures.map((f) => <Figure key={f.title} f={f} />)}
          </div>
        </div>
      </section>
      <section className="cm">
        <h2>{h.skillsTitle}</h2>
        <ul>
          {h.skills.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <div>
                <p>{s.body}</p>
                <p>{s.proof}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="ab" id="s">
        <div className="sv2">
          <canvas aria-hidden="true" />
          <div className="tx">
            <h2>{h.aboutTitle}</h2>
            <p className="ld">{h.aboutLead}</p>
            <div className="bd">
              {h.aboutBody.map((t) => <p key={t}>{t}</p>)}
              <dl className="tl">
                {h.aboutList.map((r) => (
                  <div key={r.term}>
                    <dt>{r.term}</dt>
                    <dd>
                      {r.text}
                      {r.nowrap && <> <span style={{ whiteSpace: "nowrap" }}>{r.nowrap}</span></>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="fin" aria-hidden="true">
            <div className="fw">
              {h.finale.words.map((w) => <span key={w}><span>{w}</span></span>)}
            </div>
            <p className="cp">{h.finale.caption}</p>
          </div>
        </div>
      </section>
      <HomeScenes />
    </>
  );
}

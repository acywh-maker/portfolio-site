import { site } from "../../content/site";
import PageStyle from "../../lib/pageStyle";
import Nav from "../../components/Nav";
import AboutChat from "../../components/AboutChat";

const page = site.aboutPage;

export const metadata = { title: page.title, description: site.tagline };

export default function AboutPage() {
  return (
    <>
      <PageStyle name="about" />
      <Nav current="about" />
      <main>
        <div className="ch">
          <h1 lang="en">{page.title}</h1>
          <div className="lg" aria-live="polite">
            <div className="an">
              <i><canvas /></i>
              <div className="bb">
                {page.greeting.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
          </div>
        </div>
        <div className="qs">
          <div>
            {page.questions.map((q, i) => (
              <button type="button" data-q={i} key={q.q}>{q.q}</button>
            ))}
            <button type="button" className="al">{page.allLabel}</button>
          </div>
        </div>
        {page.questions.map((q, i) => (
          <div hidden data-a={i} key={q.q}>
            {q.answer.map((t) => <p key={t}>{t}</p>)}
            {q.list && (
              <ul className="xs">
                {q.list.map((x) => (
                  <li key={x.title}><b>{x.title}</b><span>{x.text}</span></li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </main>
      <AboutChat doneLabel={page.doneLabel} />
    </>
  );
}

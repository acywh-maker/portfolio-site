import Link from "next/link";
import { site } from "../content/site";
import PageStyle from "../lib/pageStyle";
import Nav from "../components/Nav";
import { ArrowRight } from "../components/Icons";

const t = site.notFound;

export const metadata = { title: t.title };

export default function NotFound() {
  return (
    <>
      <PageStyle name="detail" />
      <Nav />
      <main>
        <header className="pt">
          <h1>{t.title}</h1>
          <div className="ig">
            <p className="kd">{t.code}</p>
            <div className="in"><p>{t.text}</p></div>
          </div>
        </header>
        <Link className="nx" href="/">
          <span>
            <small>{t.linkLabel}</small>
            <span lang="en">{t.linkTitle}</span>
          </span>
          <ArrowRight />
        </Link>
      </main>
    </>
  );
}

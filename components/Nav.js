import Link from "next/link";
import { site } from "../content/site";

const HREF = { home: "/", projects: "/projects/", about: "/about/" };

// 위쪽 메뉴. 지금 있는 페이지만 핑크로 보여요.
export default function Nav({ current, items = ["home", "projects", "about"] }) {
  return (
    <header className="hd">
      <nav className="mn" aria-label={site.nav.label}>
        {items.map((k) => (
          <Link
            key={k}
            lang="en"
            href={HREF[k]}
            className={k === current ? "on" : undefined}
            aria-current={k === current ? "page" : undefined}
          >
            {site.nav[k]}
          </Link>
        ))}
      </nav>
    </header>
  );
}

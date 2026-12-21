import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { basePath } from "./asset";
import { site } from "../content/site";

const L = site.detail;
const escAttr = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();

// 표·코드 칸 이름(화면 읽기 프로그램용): 바로 위 제목을 따서 "표: 제목" 으로 붙여요.
// 같은 제목 아래 두 번째부터는 "표 2: 제목" 이에요. 20자를 넘으면 뒤를 잘라요.
const ctx = { heading: "", seen: {} };
const boxLabel = (word) => {
  const key = word + "|" + ctx.heading;
  ctx.seen[key] = (ctx.seen[key] || 0) + 1;
  const n = ctx.seen[key];
  const label = ctx.heading ? `${word}${n > 1 ? " " + n : ""}: ${ctx.heading}` : `${word}${n > 1 ? " " + n : ""}`;
  return escAttr(label.slice(0, 20));
};

const renderer = new marked.Renderer();

renderer.heading = function (token) {
  const html = this.parser.parseInline(token.tokens);
  ctx.heading = plain(html);
  return `<h${token.depth}>${html}</h${token.depth}>\n`;
};

// 표: 넓으면 옆으로 밀어 볼 수 있게 감싸요. 오른쪽 맞춤 칸은 숫자 칸(n)이에요.
renderer.table = function (token) {
  const cell = (c, tag, i) => {
    const right = token.align[i] === "right";
    return `<${tag}${right && tag === "td" ? ' class="n"' : ""}>${this.parser.parseInline(c.tokens)}</${tag}>`;
  };
  const head = token.header.map((c, i) => cell(c, "th", i)).join("");
  const body = token.rows.map((r) => `<tr>${r.map((c, i) => cell(c, "td", i)).join("")}</tr>`).join("");
  return `<div class="tb" data-label="${boxLabel(L.table)}"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
};

const baseCode = renderer.code.bind(renderer);
renderer.code = (token) => baseCode(token).replace("<pre>", `<pre data-label="${boxLabel(L.code)}">`);

// 할 일 목록은 네모 표시만 쓰고 체크 상자는 넣지 않아요.
renderer.checkbox = () => "";
// 영상: ![설명](/video/파일.mp4 "아래 한 줄") → 소리 없이 반복 재생되는 영상. 같은 이름의 .webp 를 첫 화면으로 써요.
const baseImage = renderer.image.bind(renderer);
renderer.image = (token) => {
  // 주소 끝에 #play 를 붙이면 자동 재생하지 않고, 재생 버튼을 눌러야 봐요 (소리 있는 영상용)
  const href = token.href || "";
  const click = /#play$/i.test(href);
  const file = href.replace(/#play$/i, "");
  if (!/\.(mp4|webm)$/i.test(file)) return baseImage(token);
  const src = file.startsWith("/") ? basePath + file : file;
  const poster = src.replace(/\.(mp4|webm)$/i, ".webp");
  const cap = token.title ? `<figcaption>${escAttr(token.title)}</figcaption>` : "";
  const how = click ? 'controls playsinline preload="none"' : 'autoplay muted loop playsinline controls preload="metadata"';
  return `<figure class="vd"><video src="${escAttr(src)}" poster="${escAttr(poster)}" ${how} aria-label="${escAttr(token.text)}"></video>${cap}</figure>`;
};
// 영상 한 줄만 있는 문단은 <p>로 감싸지 않아요 (<p> 안에 <figure>가 들어가면 빈 문단이 생겨요)
const baseParagraph = renderer.paragraph.bind(renderer);
renderer.paragraph = function (token) {
  const t = (token.tokens || []).filter((x) => !(x.type === "text" && !x.text.trim()));
  if (t.length === 1 && t[0].type === "image" && /\.(mp4|webm)(#play)?$/i.test(t[0].href)) return renderer.image(t[0]);
  return baseParagraph(token);
};
renderer.listitem = function (item) {
  const body = this.parser.parse(item.tokens, !!item.loose);
  return `<li${item.task ? ' class="todo"' : ""}>${body}</li>\n`;
};

// 바깥 링크는 새 창으로(화면 읽기 프로그램에 '(새 창)'을 알려요), 사이트 안 링크는 하위 경로를 붙여요.
const baseLink = renderer.link.bind(renderer);
renderer.link = (token) => {
  const href = token.href || "";
  if (href.startsWith("/")) token = { ...token, href: basePath + href };
  const html = baseLink(token);
  if (!href.startsWith("http")) return html;
  return html
    .replace("<a ", '<a target="_blank" rel="noopener noreferrer" ')
    .replace(/<\/a>$/, `<span class="sr">${L.newWindow}</span></a>`);
};

export const render = (md, heading = "") => {
  ctx.heading = heading;
  ctx.seen = {};
  return marked.parse(md, { renderer, gfm: true });
};

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

// '링크' 칸: "- 이름: [글](주소)" 줄은 누르는 줄로, 주소가 없는 줄은 회색 '링크 준비 중' 줄로 만들어요.
function linkList(body) {
  const lines = body.split("\n").filter((l) => l.trim());
  if (!lines.every((l) => /^\s*-\s/.test(l))) return null;
  const items = lines.map((l) => {
    const t = l.replace(/^\s*-\s+/, "");
    const m = t.match(/^([^:：]+)[:：]\s*(.*)$/);
    const name = (m ? m[1] : t).trim();
    const rest = m ? m[2].trim() : "";
    const a = rest.match(/\[([^\]]+)\]\(([^)]+)\)/);
    if (a) {
      const href = a[2];
      const ext = href.startsWith("http");
      const url = href.startsWith("/") ? basePath + href : href;
      return `<li><a href="${escAttr(url)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${marked.parseInline(name)}<small>${marked.parseInline(a[1])}</small>${ext ? `<span class="sr">${L.newWindow}</span>` : ""}${ARROW}</a></li>`;
    }
    const known = rest && !/확인 필요/.test(rest);
    return `<li><span>${marked.parseInline(name)}<small>${known ? marked.parseInline(rest) : L.noLink}</small></span></li>`;
  });
  return `<ul class="lk">${items.join("")}</ul>`;
}

// 소개나 '프로젝트' 칸의 "- 이름: 값" 줄은 왼쪽 정보 목록으로 보내요.
const META_LINE = /^-\s+([^:：\n]{1,8})[:：]\s+(.+)$/;
function pullMeta(text) {
  const meta = [];
  const rest = [];
  for (const line of text.split("\n")) {
    const m = line.match(META_LINE);
    if (m) meta.push({ label: m[1].replace(/^[^\p{L}\p{N}]+/u, "").trim(), value: marked.parseInline(m[2].trim()) });
    else rest.push(line);
  }
  return { meta, text: rest.join("\n").trim() };
}

// 첫 '## ' 앞은 소개, 그 뒤는 '## 제목'마다 한 칸으로 나눠요.
// 제목 앞 번호(1. )는 떼어 작은 번호로, ' — ' 뒤는 목차에서만 빼요.
// 첫 칸이 '프로젝트'면 목차에 넣지 않고, 그 안의 "- 이름: 값" 은 정보 목록으로, 나머지 줄(첫 줄 제외)은 소개 아래로 보내요.
export function readSections(dir, slug) {
  const file = path.join(process.cwd(), "content", dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const md = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const parts = ("\n" + md).split(/\n## /);
  const introPart = pullMeta(parts.shift().trim());
  const meta = [...introPart.meta];
  let introMd = introPart.text;

  const raw = parts.map((p) => {
    const nl = p.indexOf("\n");
    return { title: (nl < 0 ? p : p.slice(0, nl)).trim(), body: nl < 0 ? "" : p.slice(nl + 1).trim() };
  });
  if (raw[0] && raw[0].title === "프로젝트") {
    const first = raw.shift();
    const pm = pullMeta(first.body);
    meta.push(...pm.meta);
    const extra = pm.text.split("\n").filter((l) => /^\s*-\s/.test(l)).slice(1);
    if (extra.length) introMd += "\n\n" + extra.join("\n");
  }

  const sections = raw.map((r, i) => {
    const title = r.title.replace(/^\d+\.\s*/, "");
    const toc = title.split(" — ")[0].trim();
    const html = (/^링크$/.test(toc) && linkList(r.body)) || render(r.body, plain(marked.parseInline(toc)));
    return {
      id: `s${i + 1}`,
      no: String(i + 1).padStart(2, "0"),
      tocHtml: marked.parseInline(toc),
      titleHtml: marked.parseInline(title),
      html,
    };
  });
  return { intro: introMd ? render(introMd) : "", meta, sections };
}

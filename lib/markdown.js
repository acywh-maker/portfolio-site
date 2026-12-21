import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { basePath } from "./asset";

const renderer = new marked.Renderer();

// 표: 넓으면 옆으로 밀어 볼 수 있게 감싸요. 오른쪽 맞춤 칸은 숫자 칸(n)이에요.
renderer.table = function (token) {
  const cell = (c, tag, i) => {
    const right = token.align[i] === "right";
    return `<${tag}${right && tag === "td" ? ' class="n"' : ""}>${this.parser.parseInline(c.tokens)}</${tag}>`;
  };
  const head = token.header.map((c, i) => cell(c, "th", i)).join("");
  const body = token.rows.map((r) => `<tr>${r.map((c, i) => cell(c, "td", i)).join("")}</tr>`).join("");
  return `<div class="tb"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
};

// 할 일 목록은 네모 표시만 쓰고 체크 상자는 넣지 않아요.
renderer.checkbox = () => "";
renderer.listitem = function (item) {
  const body = this.parser.parse(item.tokens, !!item.loose);
  return `<li${item.task ? ' class="todo"' : ""}>${body}</li>\n`;
};

// 바깥 링크는 새 창으로, 사이트 안 링크는 하위 경로를 붙여요.
const baseLink = renderer.link.bind(renderer);
renderer.link = (token) => {
  const href = token.href || "";
  if (href.startsWith("/")) token = { ...token, href: basePath + href };
  const html = baseLink(token);
  return href.startsWith("http") ? html.replace("<a ", '<a target="_blank" rel="noopener noreferrer" ') : html;
};

export const render = (md) => marked.parse(md, { renderer, gfm: true });

// 첫 '## ' 앞은 소개, 그 뒤는 '## 제목'마다 한 칸으로 나눠요.
export function readSections(dir, slug) {
  const file = path.join(process.cwd(), "content", dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const md = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const parts = ("\n" + md).split(/\n## /);
  const intro = parts.shift().trim();
  const sections = parts.map((p) => {
    const nl = p.indexOf("\n");
    const title = (nl < 0 ? p : p.slice(0, nl)).trim();
    const body = nl < 0 ? "" : p.slice(nl + 1).trim();
    return { titleHtml: marked.parseInline(title), html: render(body) };
  });
  return { intro: intro ? render(intro) : "", sections };
}

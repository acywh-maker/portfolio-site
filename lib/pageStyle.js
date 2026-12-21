import fs from "node:fs";
import path from "node:path";

// 페이지마다 다른 모양(styles/pages/<이름>.css)을 그 페이지에만 붙여요.
// 페이지를 떠나면 같이 사라져서 다른 페이지 모양과 섞이지 않아요.
const cache = {};
export default function PageStyle({ name }) {
  if (!cache[name]) {
    cache[name] = fs.readFileSync(path.join(process.cwd(), "styles", "pages", `${name}.css`), "utf8");
  }
  return <style dangerouslySetInnerHTML={{ __html: cache[name] }} />;
}

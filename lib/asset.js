// 사이트가 하위 경로(예: GitHub Pages의 /저장소이름/)에 올라가도 그림·파일 주소가 맞게 앞에 붙여요.
// next/link 는 알아서 붙이니, <img> 같은 날 주소에만 써요.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p) => (p && p.startsWith("/") ? basePath + p : p);

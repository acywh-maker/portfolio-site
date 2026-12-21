/** @type {import('next').NextConfig} */

// 사이트를 하위 경로에 올릴 때(예: GitHub Pages의 /저장소이름/) NEXT_PUBLIC_BASE_PATH 에 그 경로를 넣어요.
// Vercel처럼 맨 앞 주소에 올릴 때는 비워 두면 돼요.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // 정적 파일로 내보내요. Vercel과 GitHub Pages 둘 다 그대로 올릴 수 있어요.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;

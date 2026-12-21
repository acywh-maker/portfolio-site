import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { Arimo } from "next/font/google";
import { site } from "../content/site";

// Helvetica 가 없는 컴퓨터(윈도우 등)에서 영문을 비슷하게 보여 주는 글꼴. 빌드할 때 받아서 사이트 안에 같이 올려요.
const arimo = Arimo({ subsets: ["latin"], variable: "--font-arimo", display: "swap" });

export const metadata = {
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.tagline,
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className={arimo.variable}>
      <body>{children}</body>
    </html>
  );
}

"use client";
import { useEffect } from "react";

// 날짜 목록을 내려 읽으면, 화면 가운데쯤 온 일의 날짜로 왼쪽 큰 숫자가 굴러가요.
export default function DateRoller() {
  useEffect(() => {
    const od = document.querySelector(".od");
    if (!od) return;
    const is = [...od.querySelectorAll("i")];
    const es = [...document.querySelectorAll(".e4")];
    let cur = null;
    const go = () => {
      let a = es[0];
      for (const e of es) if (e.getBoundingClientRect().top < innerHeight * 0.55) a = e;
      if (a === cur) return;
      cur = a;
      es.forEach((e) => e.classList.toggle("on", e === a));
      [...a.dataset.d.replace(".", "")].forEach((n, i) => {
        is[i].style.transitionDelay = i * 0.03 + "s";
        is[i].style.transform = "translateY(-" + n + "em)";
      });
    };
    // 하위 페이지의 '프로젝트 목록'(#list)으로 왔을 때: 페이지 스타일이 늦게 붙어서 브라우저가 엉뚱한 곳에 멈춰요.
    // 스타일이 붙은 뒤에 그 칸으로 한 번 더 옮겨요.
    const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const jump = () => t && t.scrollIntoView({ behavior: "instant", block: "start" });
    if (t) {
      requestAnimationFrame(() => requestAnimationFrame(jump));
      if (document.readyState !== "complete") addEventListener("load", jump, { once: true });
    }
    go();
    addEventListener("scroll", go, { passive: true });
    addEventListener("resize", go);
    return () => {
      removeEventListener("scroll", go);
      removeEventListener("resize", go);
      removeEventListener("load", jump);
    };
  }, []);
  return null;
}

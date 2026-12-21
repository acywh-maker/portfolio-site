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
    go();
    addEventListener("scroll", go, { passive: true });
    addEventListener("resize", go);
    return () => {
      removeEventListener("scroll", go);
      removeEventListener("resize", go);
    };
  }, []);
  return null;
}

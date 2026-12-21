"use client";

import { useEffect } from "react";

// 하위 페이지 목차 움직임 (화면에 그리는 건 없어요).
// - 지금 읽는 칸을 목차에 핑크로 표시해요: 화면 위 40% 선을 지난 마지막 칸, 페이지 끝이면 마지막 칸.
// - 목차를 누르면 주소 기록을 쌓지 않고(뒤로 가기 = 이전 페이지) 그 칸으로 가서 칸 제목에 포커스를 옮겨요.
// - 옆으로 넘치는 표·코드·휴대폰 목차 바는 더 있는 쪽 끝을 흐리게 하고, 넘칠 때만 키보드로 갈 수 있게 해요.
// - 움직임 줄이기 설정은 움직일 때마다 다시 확인해요.
export default function DetailToc({ fallbackLabel }) {
  useEffect(() => {
    const tc = document.querySelector(".toc");
    const sd = document.querySelector(".sd");
    if (!tc || !sd) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const beh = () => (mq.matches ? "auto" : "smooth");
    // 움직임 줄이기를 켠 사람에게는 본문 영상을 저절로 재생하지 않아요 (재생 버튼으로 볼 수 있어요)
    if (mq.matches) document.querySelectorAll(".md video[autoplay]").forEach((v) => { v.autoplay = false; v.pause(); });
    const ls = [...tc.querySelectorAll("a")];
    const ss = ls.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    let k = -1;
    let raf = 0;

    function mark() {
      let n = 0;
      const y = innerHeight * 0.4;
      ss.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top < y) n = i;
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) n = ls.length - 1;
      if (n === k) return;
      k = n;
      ls.forEach((a, i) => {
        a.classList.toggle("on", i === n);
        if (i === n) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      const a = ls[n];
      if (!a) return;
      if (tc.scrollWidth > tc.clientWidth) tc.scrollTo({ left: a.offsetLeft - 14, behavior: beh() });
      else if (sd.scrollHeight > sd.clientHeight) {
        const t = tc.offsetTop + a.offsetTop;
        if (t < sd.scrollTop || t + a.offsetHeight > sd.scrollTop + sd.clientHeight) {
          sd.scrollTo({ top: t - sd.clientHeight / 2, behavior: beh() });
        }
      }
    }
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; mark(); });
    };

    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const s = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (!s) return;
      e.preventDefault();
      s.scrollIntoView({ behavior: beh(), block: "start" });
      history.replaceState(history.state, "", a.hash);
      const h = s.querySelector("h2");
      if (h) h.focus({ preventScroll: true });
    };
    tc.addEventListener("click", onClick);

    const sx = [tc, ...document.querySelectorAll(".md .tb, .md pre")];
    function edge(el) {
      const m = el.scrollWidth - el.clientWidth;
      el.classList.toggle("fl", el.scrollLeft > 1);
      el.classList.toggle("fr", m > 1 && el.scrollLeft < m - 1);
      if (el === tc) return;
      if (m > 1) {
        el.tabIndex = 0;
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", el.dataset.label || fallbackLabel);
      } else {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    }
    const edges = () => sx.forEach(edge);
    const onEdge = (e) => edge(e.currentTarget);
    sx.forEach((el) => el.addEventListener("scroll", onEdge, { passive: true }));

    const reset = () => { k = -1; tick(); edges(); };
    mark();
    edges();
    if (document.fonts) document.fonts.ready.then(reset);
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", reset);
    addEventListener("pageshow", reset);
    return () => {
      tc.removeEventListener("click", onClick);
      sx.forEach((el) => el.removeEventListener("scroll", onEdge));
      removeEventListener("scroll", tick);
      removeEventListener("resize", reset);
      removeEventListener("pageshow", reset);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [fallbackLabel]);
  return null;
}

"use client";
import { useEffect } from "react";
import { basePath } from "../lib/asset";

// 소개 페이지: 질문을 누르면 핑크 얼굴이 대답해요. 얼굴은 마우스를 따라봐요.
// 글은 페이지에 숨겨 둔 [data-a] 칸에서 가져와요.

const T2 = Math.PI * 2;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function face(x, a, b, r, vx, vy, f, t, n, still, K) {
  x.beginPath(); x.arc(a, b, r, 0, T2); x.fillStyle = f.s; x.fill();
  const { h, k } = f, l = Math.hypot(vx, vy) || 1, q = Math.min(1, l / (r * 3 + 40)),
    ox = vx / l * q * r * .2, oy = vy / l * q * r * .15 + r * .08,
    sp = r * [.27, .32, .24, .29, .26, .3][k], ew = r * [.08, .085, .095, .08, .09, .075][k], eh = r * [.13, .09, .1, .15, .095, .13][k];
  let bl = 1;
  if (!still) { const z = (t / 1000 + n * 1.7) % (3.6 + n); if (z < .14) bl = Math.abs(z / .07 - 1); }
  x.save(); x.beginPath(); x.arc(a, b, r + .5, 0, T2); x.clip(); x.translate(a + ox * .35, b + oy * .3); x.fillStyle = f.c; x.beginPath();
  if (h === 0) x.rect(-2 * r, -2 * r, 4 * r, 1.55 * r);
  else if (h === 1) { x.moveTo(-1.2 * r, .1 * r); x.quadraticCurveTo(-.2 * r, -.2 * r, .35 * r, -1.1 * r); x.lineTo(-1.2 * r, -1.2 * r); }
  else if (h === 2) { x.moveTo(1.2 * r, -.02 * r); x.quadraticCurveTo(.1 * r, -.25 * r, -.5 * r, -1.1 * r); x.lineTo(1.2 * r, -1.2 * r); }
  else if (h === 3) { x.moveTo(-1.2 * r, .6 * r); x.quadraticCurveTo(-.65 * r, .1 * r, -.5 * r, -.3 * r); x.quadraticCurveTo(0, -.62 * r, .5 * r, -.3 * r); x.quadraticCurveTo(.65 * r, .1 * r, 1.2 * r, .6 * r); x.lineTo(1.2 * r, -1.3 * r); x.lineTo(-1.2 * r, -1.3 * r); }
  else if (h === 4) { for (let i = -2; i < 3; i++) { x.moveTo(i * .42 * r, -.78 * r); x.arc(i * .42 * r, -.78 * r, .31 * r, 0, T2); } }
  else if (h === 5) x.rect(-2 * r, -2 * r, 4 * r, 1.32 * r);
  else { x.moveTo(-1.2 * r, -.2 * r); x.quadraticCurveTo(-.5 * r, -.35 * r, -.05 * r, -1.1 * r); x.quadraticCurveTo(.5 * r, -.35 * r, 1.2 * r, -.2 * r); x.lineTo(1.2 * r, -1.3 * r); x.lineTo(-1.2 * r, -1.3 * r); }
  x.fill(); x.restore();
  x.fillStyle = x.strokeStyle = K; x.lineCap = "round";
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(a + ox + s * sp, b + oy, ew, Math.max(eh * bl, r * .025), 0, 0, T2); x.fill(); }
  const w = r * [.1, .08, .06, .07, .09, .12][k];
  x.beginPath(); x.lineWidth = r * .06; x.moveTo(a + ox * 1.1 - w, b + oy + r * .36); x.lineTo(a + ox * 1.1 + w, b + oy + r * .36); x.stroke();
}

function fit(c) {
  const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
  return [x, w, h];
}

export default function AboutChat({ doneLabel }) {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const v = (n) => css.getPropertyValue(n).trim();
    const K = v("--w"), L = v("--l"), D = v("--d");
    const me = { h: 1, k: 0, s: L, c: D };

    const lg = document.querySelector(".lg"), bx = document.querySelector(".qs div");
    if (!lg || !bx) return;
    let left = document.querySelectorAll("[data-q]").length;
    const timers = [];
    const end = () => scrollTo({ top: 1e7, behavior: still ? "instant" : "smooth" });
    const ask = (b, now) => {
      const u = document.createElement("p"); u.className = "us in2"; u.textContent = b.textContent; lg.append(u);
      const a = document.createElement("div"); a.className = "an in2";
      a.innerHTML = '<i><canvas></canvas></i><div class="bb"><div class="ty"><s></s><s></s><s></s></div></div>';
      lg.append(a);
      const f = () => {
        a.querySelector(".bb").innerHTML = document.querySelector('[data-a="' + b.dataset.q + '"]').innerHTML;
        if (!now) end();
      };
      b.remove();
      if (!--left) {
        bx.querySelector(".al")?.remove();
        const go = document.createElement("a");
        go.className = "nxs"; go.href = basePath + "/projects/"; go.textContent = doneLabel;
        bx.append(go);
      }
      if (now || still) f(); else timers.push(setTimeout(f, 750));
      if (!now) end();
    };
    bx.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("al")) {
        const y = lg.getBoundingClientRect().bottom + scrollY - 160;
        document.querySelectorAll("[data-q]").forEach((q) => ask(q, true));
        scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
      } else ask(b);
    };

    let m = null, raf = 0;
    const mv = (e) => { m = [e.clientX, e.clientY]; };
    addEventListener("pointermove", mv, { passive: true });
    const g = (t) => {
      document.querySelectorAll(".an canvas").forEach((c) => {
        const b = c.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) return;
        const [x, w, h] = fit(c);
        face(x, w / 2, h / 2, w * .48, m ? m[0] - b.left - w / 2 : 60, m ? m[1] - b.top - h / 2 : 30, me, t, 0, still, K);
      });
      raf = requestAnimationFrame(g);
    };
    raf = requestAnimationFrame(g);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      removeEventListener("pointermove", mv);
      bx.onclick = null;
    };
  }, [doneLabel]);
  return null;
}

"use client";
import { useEffect } from "react";

// 홈의 움직임을 모두 맡아요. 글은 페이지(app/page.js)에 있고, 여기서는 움직이기만 해요.
// 1) 첫 화면: 등고선 배경, 마우스를 따라다니는 핑크 얼룩, 내리면 얼룩이 화면을 덮고 문장이 올라와요.
// 2) Projects: 세로로 내리면 그림 줄이 옆으로 흘러요.
// 3) 소개: 핑크 얼굴이 마우스를 보고, 끝까지 내리면 핑크 화면으로 닫혀요.

const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const T2 = Math.PI * 2;

// "#0A0A0A" 같은 색을 투명도를 준 rgba 로 바꿔요.
function rgba(hex, a) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function contour(c, s) {
  const w = c.parentNode.clientWidth, h = c.parentNode.clientHeight;
  c.width = w; c.height = h;
  const g = c.getContext("2d"), n = 14, X = Math.ceil(w / n) + 1, Y = Math.ceil(h / n) + 1;
  const F = (x, y) => { x *= n / 330; y *= n / 330; return Math.sin(x * 1.1 + s + Math.sin(y * 1.3 + s) * 1.2) + Math.sin(y * 1.5 - s + Math.cos(x * .9) * 1.4) + .6 * Math.sin((x + y) * 1.9 + s * 2); };
  const v = [];
  for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) v.push(F(i, j));
  g.strokeStyle = c.dataset.color; g.lineWidth = 1.2; g.beginPath();
  for (let L = -2; L <= 2.2; L += .62) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    const a = v[j * X + i] - L, b = v[j * X + i + 1] - L, d = v[(j + 1) * X + i + 1] - L, e = v[(j + 1) * X + i] - L, P = [];
    if (a * b < 0) P.push([i + a / (a - b), j]);
    if (b * d < 0) P.push([i + 1, j + b / (b - d)]);
    if (d * e < 0) P.push([i + e / (e - d), j + 1]);
    if (e * a < 0) P.push([i, j + a / (a - e)]);
    for (let k = 0; k + 1 < P.length; k += 2) { g.moveTo(P[k][0] * n, P[k][1] * n); g.lineTo(P[k + 1][0] * n, P[k + 1][1] * n); }
  }
  g.stroke();
}

export default function HomeScenes() {
  useEffect(() => {
    const R = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const css = getComputedStyle(R);
    const cv = (n) => css.getPropertyValue(n).trim();
    const K = cv("--w"), L = cv("--l"), D = cv("--d");
    const offs = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
    let alive = true;
    const loop = (fn) => { const step = (t) => { if (!alive) return; fn(t); requestAnimationFrame(step); }; requestAnimationFrame(step); };

    /* 1) 첫 화면 */
    const cs = [...document.querySelectorAll("canvas[data-c]")];
    cs.forEach((c) => { const [name, a] = c.dataset.c.split(" "); c.dataset.color = rgba(cv(name), a); });
    const lines = () => cs.forEach((c, i) => contour(c, i < 2 ? 1.7 : 4.1));
    lines();
    on(window, "resize", lines);

    const he = document.querySelector(".hero"), l2 = document.querySelector(".l2"), N = 30;
    let tx = innerWidth * .62, ty = innerHeight * .45, auto = true;
    const pts = [...Array(N)].map(() => ({ x: tx, y: ty }));
    on(he, "pointermove", (e) => { const r = he.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; auto = false; });
    on(he, "pointerleave", () => { auto = true; });

    const st = document.querySelector(".st"), gs = document.querySelector(".gs"), bg = document.querySelector(".big1");
    const wd = [...document.querySelectorAll(".wd")], cp = document.querySelectorAll(".cap");
    const sm = (p, a, b) => { p = cl((p - a) / (b - a)); return p * p * (3 - 2 * p); };
    let sp = 0;
    // 스크롤 연출을 켤 때 '숨기기' 움직임이 재생되지 않게, 첫 화면이 그려질 때까지만 움직임을 꺼 둬요.
    if (!still) {
      R.classList.add("mv", "mv0");
      void R.offsetWidth;
      requestAnimationFrame(() => requestAnimationFrame(() => R.classList.remove("mv0")));
    }

    function scene() {
      const p = cl(scrollY / Math.max(1, st.offsetHeight - innerHeight));
      sp += (p - sp) * .14; if (Math.abs(p - sp) < .0004) sp = p;
      const y = "translateY(" + (-cl((sp - .42) / .385) * innerHeight) + "px)";
      wd.forEach((w) => { w.style.transform = y; });
      cp.forEach((c) => { c.style.transform = y; });
      gs.style.transform = "translateY(" + (50 - 100 * sm(sp, .44, .8)) + "%)";
      if (p > .68) bg.classList.add("go"); else if (p < .62) bg.classList.remove("go");
    }
    function blob(t) {
      if (!still) scene();
      const grow = still ? 0 : sm(sp, .05, .34);
      if (scrollY < st.offsetHeight) {
        if (grow > 0) { tx += (innerWidth / 2 - tx) * grow; ty += (innerHeight / 2 - ty) * grow; }
        if (auto && !still) { tx = innerWidth * (.5 + .3 * Math.sin(t / 1700)); ty = innerHeight * (.46 + .2 * Math.sin(t / 1150)); }
        const R0 = Math.max(95, Math.min(innerWidth, innerHeight * 1.4) * .2), Rr = R0 + (Math.hypot(innerWidth, innerHeight) * .72 - R0) * grow;
        const q = [];
        pts.forEach((p, i) => {
          const a = i / N * 6.2832, k = .07 + .09 * (.5 + .5 * Math.sin(a * 2 + t / 900));
          p.x += (tx - p.x) * k; p.y += (ty - p.y) * k;
          const r = Rr * (1 + .17 * Math.sin(a * 3 + t / 620) + .1 * Math.sin(a * 5 - t / 800));
          q.push([p.x + Math.cos(a) * r, p.y + Math.sin(a) * r]);
        });
        const M = (a, b) => ((a[0] + b[0]) / 2).toFixed(1) + " " + ((a[1] + b[1]) / 2).toFixed(1);
        let d = "M" + M(q[N - 1], q[0]);
        for (let i = 0; i < N; i++) { const a = q[i], b = q[(i + 1) % N]; d += "Q" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " " + M(a, b); }
        l2.style.clipPath = grow >= 1 ? "none" : 'path("' + d + 'Z")';
      }
    }
    if (still) blob(0); else loop(blob);

    /* 2) Projects: 옆으로 흐르는 그림 줄 */
    const hz = document.querySelector(".hz"), tr = document.querySelector(".tr"), pt = document.querySelector(".pt");
    function f() {
      const t = hz.offsetTop - scrollY, H = innerHeight, W = innerWidth, p = cl(-t / Math.max(1, hz.offsetHeight - H));
      if (W > 800) { const S = still ? 0 : W * (.46 + .66 * cl(t / H)); tr.style.transform = "translateX(" + (S - p * (tr.offsetWidth - W + S)) + "px)"; }
      else tr.style.transform = "";
      if (!still) {
        bg.style.opacity = t < H ? cl((t / H - .52) / .36) : 1;
        if (t < H * (W > 800 ? .7 : .92)) pt.classList.add("go");
        else if (t > H * (W > 800 ? .85 : .98)) pt.classList.remove("go");
      }
    }
    on(window, "scroll", f, { passive: true });
    on(window, "resize", f);
    f();

    /* 3) 소개: 얼굴이 마우스를 보고, 끝까지 내리면 핑크로 닫혀요 */
    const A = document.querySelector(".ab"), V = A.querySelector(".sv2"), C = A.querySelector("canvas"), X = A.querySelector(".tx"), Fi = A.querySelector(".fin");
    const mix = (a, b, t) => a + (b - a) * t;
    const ss = (v, a, b) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
    const rn = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5; return s - Math.floor(s); };
    if (still) R.classList.add("still");
    let m = null, gx = 0, gy = 0;
    on(window, "pointermove", (e) => { if (e.pointerType !== "touch") m = [e.clientX, e.clientY]; }, { passive: true });
    on(R, "pointerleave", () => { m = null; });
    const disc = (x, a, b, r, c) => { x.beginPath(); x.arc(a, b, Math.max(0, r), 0, T2); x.fillStyle = c; x.fill(); };

    function face(x, a, b, r, vx, vy, id, t, skin, hair, ink) {
      disc(x, a, b, r, skin); if (r < 7) return;
      const h = (id * 5 + (id / 6 | 0)) % 7, k = id % 6, l = Math.hypot(vx, vy) || 1, q = Math.min(1, l / (r * 3 + 40)),
        ox = vx / l * q * r * .2, oy = vy / l * q * r * .15 + r * .08,
        sp2 = r * [.27, .32, .24, .29, .26, .3][k], ew = r * [.08, .085, .095, .08, .09, .075][k], eh = r * [.13, .09, .1, .15, .095, .13][k];
      let bl = 1;
      if (!still) { const z = (t / 1000 + rn(id) * 7) % (3.4 + rn(id + 9) * 3); if (z < .14) bl = Math.abs(z / .07 - 1); }
      x.save(); x.beginPath(); x.arc(a, b, r + .5, 0, T2); x.clip(); x.translate(a + ox * .35, b + oy * .3); x.fillStyle = hair; x.beginPath();
      if (h === 0) x.rect(-2 * r, -2 * r, 4 * r, 1.55 * r);
      else if (h === 1) { x.moveTo(-1.2 * r, .1 * r); x.quadraticCurveTo(-.2 * r, -.2 * r, .35 * r, -1.1 * r); x.lineTo(-1.2 * r, -1.2 * r); }
      else if (h === 2) { x.moveTo(1.2 * r, -.02 * r); x.quadraticCurveTo(.1 * r, -.25 * r, -.5 * r, -1.1 * r); x.lineTo(1.2 * r, -1.2 * r); }
      else if (h === 3) { x.moveTo(-1.2 * r, .6 * r); x.quadraticCurveTo(-.65 * r, .1 * r, -.5 * r, -.3 * r); x.quadraticCurveTo(0, -.62 * r, .5 * r, -.3 * r); x.quadraticCurveTo(.65 * r, .1 * r, 1.2 * r, .6 * r); x.lineTo(1.2 * r, -1.3 * r); x.lineTo(-1.2 * r, -1.3 * r); }
      else if (h === 4) { for (let i = -2; i < 3; i++) { x.moveTo(i * .42 * r, -.78 * r); x.arc(i * .42 * r, -.78 * r, .31 * r, 0, T2); } }
      else if (h === 5) x.rect(-2 * r, -2 * r, 4 * r, 1.32 * r);
      else { x.moveTo(-1.2 * r, -.2 * r); x.quadraticCurveTo(-.5 * r, -.35 * r, -.05 * r, -1.1 * r); x.quadraticCurveTo(.5 * r, -.35 * r, 1.2 * r, -.2 * r); x.lineTo(1.2 * r, -1.3 * r); x.lineTo(-1.2 * r, -1.3 * r); }
      x.fill(); x.restore();
      x.fillStyle = x.strokeStyle = ink; x.lineCap = "round";
      for (const s of [-1, 1]) { x.beginPath(); x.ellipse(a + ox + s * sp2, b + oy, ew, Math.max(eh * bl, r * .025), 0, 0, T2); x.fill(); }
      const w = r * [.1, .08, .06, .07, .09, .12][k];
      x.beginPath(); x.lineWidth = r * .06; x.moveTo(a + ox * 1.1 - w, b + oy + r * .36); x.lineTo(a + ox * 1.1 + w, b + oy + r * .36); x.stroke();
    }

    function draw(t) {
      const b = V.getBoundingClientRect(), H = innerHeight, ar = A.getBoundingClientRect();
      if (b.top > H || b.bottom < 0) { R.classList.remove("onp"); return; }
      const w = V.clientWidth, h = still ? V.clientHeight - Fi.offsetHeight : V.clientHeight, d = Math.min(2, devicePixelRatio || 1), mo = w <= 800;
      V.style.top = still ? "" : Math.min(0, H - h) + "px";
      if (C.width !== Math.round(w * d) || C.height !== Math.round(h * d)) { C.width = Math.round(w * d); C.height = Math.round(h * d); }
      if (still) C.style.height = h + "px";
      const x = C.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
      const pin = ar.height - h, e = still ? 0 : cl((Math.min(0, H - h) - ar.top) / Math.max(1, pin)), g = ss(e, .06, .6);
      X.style.opacity = 1 - ss(e, .02, .2); X.style.visibility = e > .2 ? "hidden" : "";
      Fi.classList.toggle("go", e > .56);
      R.classList.toggle("onp", still ? Fi.getBoundingClientRect().top < 24 : g > .72);
      let X0, Y0, r0;
      if (mo) { X0 = w * .6; r0 = w * .54; Y0 = h - w * .36; }
      else { r0 = Math.min(w * .29, h * .5); X0 = w * .79; Y0 = h - r0 * .62; }
      const au = still ? [-.4, -.1] : [Math.sin(t / 1500) * .9, Math.sin(t / 2300) * .5];
      const tx2 = m && !mo ? m[0] - X0 : au[0] * r0 * 2, ty2 = m && !mo ? m[1] - b.top - Y0 : au[1] * r0 * 2;
      gx += (tx2 - gx) * (still ? 1 : .12); gy += (ty2 - gy) * (still ? 1 : .12);
      const r1 = Math.hypot(w, H) * 2.6, r = Math.exp(mix(Math.log(r0), Math.log(r1), g)), u = ss(g, 0, .55);
      face(x, mix(X0, w / 2, u), mix(Y0, h - H / 2, u), r, gx * (1 - u), gy * (1 - u) - u * .01, 18, t, L, D, K);
    }
    if (still) {
      draw(0);
      for (const ev of ["scroll", "resize"]) on(window, ev, () => draw(0), { passive: true });
    } else loop(draw);

    return () => {
      alive = false;
      offs.forEach((off) => off());
      R.classList.remove("mv", "mv0", "still", "onp");
    };
  }, []);
  return null;
}

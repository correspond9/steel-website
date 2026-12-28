import { useEffect, useRef, useState } from 'react';
import { Fabrication3D } from './fabrication-3d';
import { SiteHeader } from './site-header';

/* Visual demo of 3D / particle-level animation concepts for SteelX Décor.
   Sections: particle-morph hero · scroll fabrication · Three.js product viewer ·
   constellation navigation · project map · particle gauges + CTA. */

const GOLD = '#d9b45b';
/* Demo override: this browser reports prefers-reduced-motion, which would freeze
   every concept to its final frame. The demo therefore always animates so the
   motion can be judged; a production page should respect the OS setting. */
const reducedMotion = () => false;

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function fitCanvas(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx as CanvasRenderingContext2D, w: rect.width, h: rect.height };
}

/* ---------------- 1 · Hero: particles assemble into rotating metalwork forms ---------------- */
type V3 = [number, number, number];
type Shape = { pts: V3[]; edges: [V3, V3][] };
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (v: number) => { const x = clamp01(v); return x * x * (3 - 2 * x); };

function tableShape(): Shape {
  const pts: V3[] = [];
  const HX = 1.85, HZ = 1.0, TY = 1.18;
  // rectangular tabletop grid
  for (let x = -HX; x <= HX + 0.01; x += 0.17) {
    for (let z = -HZ; z <= HZ + 0.01; z += 0.17) pts.push([x, TY, z]);
  }
  // tabletop edge band
  for (let i = 0; i <= 44; i++) {
    const x = -HX + (i / 44) * 2 * HX;
    pts.push([x, TY - 0.07, -HZ], [x, TY - 0.07, HZ]);
  }
  for (let i = 0; i <= 24; i++) {
    const z = -HZ + (i / 24) * 2 * HZ;
    pts.push([-HX, TY - 0.07, z], [HX, TY - 0.07, z]);
  }
  // four square legs
  const legXZ: [number, number][] = [[-1.58, -0.78], [1.58, -0.78], [-1.58, 0.78], [1.58, 0.78]];
  for (const [lx, lz] of legXZ) {
    for (let y = 0.08; y <= TY - 0.12; y += 0.09) {
      for (let s = -1; s <= 1; s += 0.5) {
        pts.push([lx + s * 0.09, y, lz - 0.09], [lx + s * 0.09, y, lz + 0.09], [lx - 0.09, y, lz + s * 0.09], [lx + 0.09, y, lz + s * 0.09]);
      }
    }
  }
  // side stretchers
  for (const zz of [-0.78, 0.78]) {
    for (let x = -1.58; x <= 1.58; x += 0.14) { pts.push([x, 0.34, zz - 0.05], [x, 0.34, zz + 0.05]); }
  }
  const edges: [V3, V3][] = [];
  const rect = (y: number, hx: number, hz: number): V3[] => [[-hx, y, -hz], [hx, y, -hz], [hx, y, hz], [-hx, y, hz]];
  for (const [y, hx, hz] of [[TY, HX, HZ], [TY - 0.12, HX, HZ]] as [number, number, number][]) {
    const c = rect(y, hx, hz);
    for (let i = 0; i < 4; i++) edges.push([c[i], c[(i + 1) % 4]]);
  }
  for (const [lx, lz] of legXZ) {
    edges.push([[lx - 0.09, 0.08, lz - 0.09], [lx - 0.09, TY - 0.12, lz - 0.09]]);
    edges.push([[lx + 0.09, 0.08, lz - 0.09], [lx + 0.09, TY - 0.12, lz - 0.09]]);
    edges.push([[lx - 0.09, 0.08, lz + 0.09], [lx - 0.09, TY - 0.12, lz + 0.09]]);
    edges.push([[lx + 0.09, 0.08, lz + 0.09], [lx + 0.09, TY - 0.12, lz + 0.09]]);
  }
  for (const zz of [-0.78, 0.78]) edges.push([[-1.58, 0.34, zz], [1.58, 0.34, zz]]);
  return { pts, edges };
}

function staircaseShape(): Shape {
  const pts: V3[] = []; const edges: [V3, V3][] = [];
  const steps = 9, run = 0.34, rise = 0.135, zHalf = 0.78, x0 = -1.55;
  for (let i = 0; i < steps; i++) {
    const xa = x0 + i * run, xb = xa + run, y = 0.12 + (i + 1) * rise;
    for (let x = xa; x <= xb + 0.01; x += 0.085) {
      for (let z = -zHalf; z <= zHalf + 0.01; z += 0.13) pts.push([x, y, z]);
    }
    for (let z = -zHalf; z <= zHalf + 0.01; z += 0.13) {
      for (let yy = y - rise + 0.03; yy < y; yy += 0.05) pts.push([xa, yy, z]);
    }
    edges.push([[xa, y, -zHalf], [xb, y, -zHalf]], [[xa, y, zHalf], [xb, y, zHalf]], [[xa, y, -zHalf], [xa, y, zHalf]]);
  }
  const top = 0.12 + steps * rise, xEnd = x0 + steps * run;
  edges.push([[x0, 0.1, -zHalf], [xEnd, top, -zHalf]], [[x0, 0.1, zHalf], [xEnd, top, zHalf]]);
  // handrail + balusters (rear edge)
  const rz = -zHalf - 0.1, railH = 0.55;
  const rStart: V3 = [x0, 0.12 + rise + railH, rz];
  const rEnd: V3 = [xEnd, top + railH, rz];
  for (let k = 0; k <= 80; k++) { const u = k / 80; pts.push([rStart[0] + (rEnd[0] - rStart[0]) * u, rStart[1] + (rEnd[1] - rStart[1]) * u, rz]); }
  edges.push([rStart, rEnd]);
  for (let i = 0; i < steps; i++) {
    const bx = x0 + (i + 0.5) * run, by = 0.12 + (i + 1) * rise;
    const u = (bx - rStart[0]) / (rEnd[0] - rStart[0]);
    const ry = rStart[1] + (rEnd[1] - rStart[1]) * u;
    for (let yy = by; yy <= ry; yy += 0.055) pts.push([bx, yy, rz]);
    edges.push([[bx, by, rz], [bx, ry, rz]]);
  }
  return { pts, edges };
}

function railingShape(): Shape {
  const pts: V3[] = []; const edges: [V3, V3][] = [];
  const HW = 1.65, y0 = 0.12, y1 = 1.68, z = 0;
  for (const y of [y0, y1]) {
    for (let x = -HW; x <= HW + 0.001; x += 0.045) pts.push([x, y, z - 0.03], [x, y, z + 0.03]);
    edges.push([[-HW, y, z], [HW, y, z]]);
  }
  const bars = 14;
  for (let i = 0; i <= bars; i++) {
    const x = -HW + (i / bars) * 2 * HW;
    for (let y = y0; y <= y1; y += 0.055) pts.push([x, y, z]);
  }
  for (const x of [-HW, HW]) {
    for (let y = y0; y <= y1; y += 0.055) pts.push([x, y, z]);
    edges.push([[x, y0, z], [x, y1, z]]);
  }
  const cy = 0.95;
  for (const [r, n] of [[0.62, 110], [0.5, 90], [0.34, 60]] as [number, number][]) {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      pts.push([Math.cos(a) * r, cy + Math.sin(a) * r, z]);
      if (k % 6 === 0) edges.push([[Math.cos(a) * r, cy + Math.sin(a) * r, z], [Math.cos(a + 0.35) * r, cy + Math.sin(a + 0.35) * r, z]]);
    }
  }
  for (const sx of [-1.08, 1.08]) {
    for (const [r, n] of [[0.42, 80], [0.26, 50]] as [number, number][]) {
      for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2; pts.push([sx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); }
    }
  }
  return { pts, edges };
}

function chandelierShape(): Shape {
  const pts: V3[] = []; const edges: [V3, V3][] = [];
  const cy = 0.95;
  for (const [r, y, n] of [[1.35, cy, 130], [0.72, cy + 0.22, 90], [0.34, cy - 0.1, 60]] as [number, number, number][]) {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      if (k % 3 === 0) { const b = a + 0.16; edges.push([[Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(b) * r, y, Math.sin(b) * r]]); }
    }
  }
  const candles = 16;
  for (let i = 0; i < candles; i++) {
    const a = (i / candles) * Math.PI * 2;
    const x = Math.cos(a) * 1.35, z = Math.sin(a) * 1.35;
    for (let y = cy + 0.08; y <= cy + 0.32; y += 0.04) pts.push([x, y, z]);
    edges.push([[x, cy, z], [x, cy + 0.34, z]]);
    const bx = Math.cos(a) * 0.72, bz = Math.sin(a) * 0.72;
    for (let u = 0; u <= 1.001; u += 0.2) {
      pts.push([x + (bx - x) * u, cy + Math.sin(u * Math.PI) * 0.22, z + (bz - z) * u]);
    }
    edges.push([[x, cy, z], [bx, cy + 0.22, bz]]);
  }
  for (let y = cy + 0.22; y <= 1.95; y += 0.04) pts.push([0, y, 0]);
  edges.push([[0, cy + 0.22, 0], [0, 1.95, 0]]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    for (let u = 0.1; u <= 1.001; u += 0.1) pts.push([Math.cos(a) * 0.72 * u, cy + 0.22, Math.sin(a) * 0.72 * u]);
    edges.push([[0, cy + 0.22, 0], [Math.cos(a) * 0.72, cy + 0.22, Math.sin(a) * 0.72]]);
  }
  return { pts, edges };
}

function resample(pts: V3[], n: number): V3[] {
  if (pts.length >= n) {
    const idx = Array.from({ length: pts.length }, (_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return idx.slice(0, n).map((i) => pts[i]);
  }
  const out: V3[] = pts.slice();
  while (out.length < n) out.push(pts[Math.floor(Math.random() * pts.length)]);
  return out;
}

export const HERO_MODELS = ['Dining Table', 'Staircase', 'Railing', 'Chandelier'];
const SHOW_SECONDS = 5.4;
const TRANS_SECONDS = 2.8;
const CYCLE_SECONDS = SHOW_SECONDS + TRANS_SECONDS;
const FIRST_ASSEMBLY = 1.8;

export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>();
  const mouse = useRef({ x: -9999, y: -9999, tx: 0, ty: 0 });
  const running = useRef(true);
  useEffect(() => { running.current = inView; }, [inView]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const N = 1000;
    const shapes: Shape[] = [tableShape(), staircaseShape(), railingShape(), chandelierShape()]
      .map((s) => ({ pts: resample(s.pts, N), edges: s.edges }));
    const M = shapes.length;
    // initial cloud: particles start scattered around the scene, then fly into the first model
    const starts: V3[] = Array.from({ length: N }, () => {
      const a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1), r = 3.4 + Math.random() * 3.4;
      return [r * Math.sin(b) * Math.cos(a), (Math.random() - 0.5) * 4 + 0.8, r * Math.sin(b) * Math.sin(a)];
    });
    // per-particle randomness: reveal delay, burst direction/amplitude, brightness
    const delays = Array.from({ length: N }, () => Math.random());
    const swirl = Array.from({ length: N }, () => Math.random());
    const burstDir: V3[] = Array.from({ length: N }, () => {
      const a = Math.random() * Math.PI * 2, y = Math.random() * 2 - 1, r = Math.sqrt(1 - y * y);
      return [Math.cos(a) * r, y * 0.75 + 0.3, Math.sin(a) * r];
    });
    const shades = Array.from({ length: N }, () => 0.65 + Math.random() * 0.6);
    const dust = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + 0.4, v: Math.random() * 0.012 + 0.004 }));
    let raf = 0;
    let t0 = performance.now();
    let rotY = 0.4;
    let lastNow = t0;
    let elapsedNow = 0;
    let dims = { w: 0, h: 0 };
    const resize = () => { const f = fitCanvas(canvas); dims = f; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement as HTMLElement);

    const project = (p: V3, ry: number, rotX: number, cx: number, cy: number, scale: number): [number, number, number] => {
      const [x0, y0, z0] = p;
      const x1 = x0 * Math.cos(ry) - z0 * Math.sin(ry);
      const z1 = x0 * Math.sin(ry) + z0 * Math.cos(ry);
      const y2 = y0 * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = y0 * Math.sin(rotX) + z1 * Math.cos(rotX);
      const f = 1 / (1 - z2 * 0.045);
      return [cx + x1 * scale * f, cy - y2 * scale * f, f];
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!running.current) return;
      const { ctx, w, h } = dims;
      if (!w || !ctx) return;
      const still = reducedMotion();
      const elapsed = Math.max(0, (now - t0) / 1000);
      elapsedNow = elapsed;
      ctx.clearRect(0, 0, w, h);

      // work out which model we are showing / transitioning between
      const initial = elapsed < FIRST_ASSEMBLY;
      let fromIdx = 0, toIdx = 0, p = 0;
      if (!initial) {
        const u = elapsed - FIRST_ASSEMBLY;
        const cyc = Math.floor(u / CYCLE_SECONDS);
        const loc = u - cyc * CYCLE_SECONDS;
        fromIdx = cyc % M;
        if (loc < SHOW_SECONDS) { toIdx = fromIdx; p = 0; }
        else { toIdx = (cyc + 1) % M; p = clamp01((loc - SHOW_SECONDS) / TRANS_SECONDS); }
      }
      const initialP = initial ? clamp01(elapsed / FIRST_ASSEMBLY) : 1;

      // ambient dust
      ctx.fillStyle = 'rgba(217,180,91,0.35)';
      for (const d of dust) {
        if (!still) { d.y -= d.v / 60; if (d.y < -0.02) d.y = 1.02; }
        ctx.beginPath(); ctx.arc(d.x * w, d.y * h, d.s, 0, Math.PI * 2); ctx.fill();
      }

      // rotation: gentle spin while formed, faster swirl while particles scatter and regroup
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      if (still) rotY = 0.7;
      else {
        const boost = initial ? Math.sin(Math.PI * initialP) * 0.3 : Math.sin(Math.PI * p) * 0.95;
        rotY += dt * (0.22 + boost);
      }
      const narrow = w < 820;
      const cx = narrow ? w * 0.5 : w * 0.69;
      const cy = h * (narrow ? 0.66 : 0.52);
      const scale = Math.min(w / (narrow ? 8.5 : 11.5), h / 5.8);
      mouse.current.tx += ((mouse.current.x >= 0 ? (mouse.current.x / Math.max(w, 1) - 0.5) : 0) - mouse.current.tx) * 0.05;
      const rotNow = rotY + mouse.current.tx * 1.4;
      const rotX = 0.5 + (mouse.current.y >= 0 ? (mouse.current.y / Math.max(h, 1) - 0.5) * 0.5 : 0);

      // wireframe: fades in after assembly, out while the model dissolves, in again for the next model
      const drawEdges = (edges: [V3, V3][], alpha: number) => {
        if (alpha <= 0.01) return;
        ctx.strokeStyle = `rgba(217,180,91,${alpha})`;
        ctx.lineWidth = 1;
        for (const [a3, b3] of edges) {
          const [ax, ay] = project(a3, rotNow, rotX, cx, cy, scale);
          const [bx, by] = project(b3, rotNow, rotX, cx, cy, scale);
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        }
      };
      const EDGE_ALPHA = 0.21;
      if (initial) drawEdges(shapes[0].edges, EDGE_ALPHA * smoothstep((initialP - 0.45) / 0.5));
      else if (p === 0) drawEdges(shapes[fromIdx].edges, EDGE_ALPHA);
      else {
        drawEdges(shapes[fromIdx].edges, EDGE_ALPHA * clamp01(1 - p * 2));
        drawEdges(shapes[toIdx].edges, EDGE_ALPHA * clamp01((p - 0.55) * 2.2));
      }

      // particles
      const A = shapes[fromIdx].pts;
      const B = shapes[toIdx].pts;
      const S0 = shapes[0].pts;
      for (let i = 0; i < N; i++) {
        let p3: V3;
        if (initial) {
          const dl = delays[i] * 0.4;
          const lp = clamp01((initialP - dl) / (1 - dl));
          const e = smoothstep(lp);
          const s = starts[i], tg = S0[i];
          p3 = [s[0] + (tg[0] - s[0]) * e, s[1] + (tg[1] - s[1]) * e, s[2] + (tg[2] - s[2]) * e];
        } else {
          const a3 = A[i], b3 = B[i];
          const dl = delays[i] * 0.14;
          const lp = clamp01((p - dl) / (1 - dl));
          const e = smoothstep(lp);
          const burst = p > 0 ? Math.sin(Math.PI * lp) : 0;
          const amp = burst * (0.75 + swirl[i] * 1.75);
          const dir = burstDir[i];
          p3 = [
            a3[0] + (b3[0] - a3[0]) * e + dir[0] * amp,
            a3[1] + (b3[1] - a3[1]) * e + dir[1] * amp + burst * swirl[i] * 0.35,
            a3[2] + (b3[2] - a3[2]) * e + dir[2] * amp,
          ];
        }
        let [px, py, f] = project(p3, rotNow, rotX, cx, cy, scale);
        // cursor repel
        const dx = px - mouse.current.x, dy = py - mouse.current.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 8100 && d2 > 0.01) {
          const d = Math.sqrt(d2), push = ((90 - d) / 90) * 16;
          px += (dx / d) * push; py += (dy / d) * push;
        }
        // while dissolving, particles shimmer brighter and slightly larger
        const burstGlow = initial ? 0 : Math.sin(Math.PI * p) * 0.35;
        const wob = still ? 1 : 1 + Math.sin(now / 700 + i) * 0.25 + burstGlow;
        const shade = shades[i];
        ctx.fillStyle = `rgba(${Math.round((235 + 20 * burstGlow) * shade)},${Math.round((195 + 30 * burstGlow) * shade)},${Math.round((105 + 40 * burstGlow) * shade)},${Math.min(1, 0.45 + f * 0.4 + burstGlow * 0.4)})`;
        ctx.beginPath(); ctx.arc(px, py, (1.1 + f * 0.9) * wob, 0, Math.PI * 2); ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.current.x = e.clientX - r.left; mouse.current.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.current.x = -9999; mouse.current.y = -9999; };
    // click: start the dissolve into the next model straight away (replay initial assembly if still loading)
    const onMouseDown = () => {
      const now = performance.now();
      if (elapsedNow < FIRST_ASSEMBLY) { t0 = now; return; }
      const u = elapsedNow - FIRST_ASSEMBLY;
      const cyc = Math.floor(u / CYCLE_SECONDS);
      const loc = u - cyc * CYCLE_SECONDS;
      const nextCycle = loc < SHOW_SECONDS ? cyc : cyc + 1;
      t0 = now - (FIRST_ASSEMBLY + nextCycle * CYCLE_SECONDS + SHOW_SECONDS) * 1000;
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onMouseDown);
    canvas.addEventListener('pointerleave', onLeave);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onMouseDown); canvas.removeEventListener('pointerleave', onLeave); };
  }, []);

  return (
    <div ref={wrapRef} className="ad-hero-canvas-wrap">
      <canvas ref={ref} className="ad-canvas" aria-label="Animation of gold particles assembling into rotating metalwork forms — dining table, staircase, railing and chandelier" />
    </div>
  );
}

/* ---------------- 2 · Fabrication scroll sequence ---------------- */
const FAB_STEPS = [
  { title: 'Raw SS sheet', body: 'A flat stainless sheet arrives and is checked for grain and finish.' },
  { title: 'Laser cutting', body: 'The contour is cut with a glowing laser head — sparks fly where it travels.' },
  { title: 'Cut & formed', body: 'The profile separates and is formed to shape.' },
  { title: 'Welding', body: 'Joints are welded — watch the shower of sparks at the seams.' },
  { title: 'PVD polish', body: 'Polished and coated in Champagne Gold PVD — the finished frame.' },
];
const PROFILE: [number, number][] = [[-170, -95], [170, -95], [170, 115], [122, 115], [122, -52], [-122, -52], [-122, 115], [-170, 115]];
function pointAlongProfile(frac: number): [number, number] {
  let total = 0;
  const segs: number[] = [];
  for (let i = 0; i < PROFILE.length; i++) {
    const a = PROFILE[i], b = PROFILE[(i + 1) % PROFILE.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push(len); total += len;
  }
  let d = ((frac % 1) + 1) % 1 * total;
  for (let i = 0; i < PROFILE.length; i++) {
    if (d <= segs[i]) {
      const a = PROFILE[i], b = PROFILE[(i + 1) % PROFILE.length], t = segs[i] ? d / segs[i] : 0;
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    d -= segs[i];
  }
  return PROFILE[0];
}
function traceProfile(ctx: CanvasRenderingContext2D, frac: number) {
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const [x, y] = pointAlongProfile((i / 200) * frac);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
}

export function FabricationCanvas({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>();
  const sparks = useRef<{ x: number; y: number; vx: number; vy: number; life: number }[]>([]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let raf = 0;
    let dims = { w: 0, h: 0, ctx: null as CanvasRenderingContext2D | null };
    const resize = () => { dims = fitCanvas(canvas); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement as HTMLElement);
    const spawn = (x: number, y: number, n: number) => {
      const arr = sparks.current;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = Math.random() * 2.6 + 0.4;
        arr.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.6, life: 1 });
      }
      if (arr.length > 500) arr.splice(0, arr.length - 500);
    };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!inView) return;
      const { ctx, w, h } = dims;
      if (!ctx || !w) return;
      const p = Math.min(1, Math.max(0, progressRef.current));
      const step = Math.min(4, Math.floor(p * 5));
      const local = Math.min(1, Math.max(0, (p - step / 5) * 5));
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2 + 6;
      const unit = Math.min(w / 590, h / 400, 1.25);
      // backdrop sheet
      const sheetIn = step === 0 ? Math.min(1, local * 1.6) : 1;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(unit, unit);
      if (step <= 1) {
        ctx.globalAlpha = sheetIn * (step === 1 ? 1 - local * 0.25 : 1);
        const g = ctx.createLinearGradient(-260, -150, 260, 150);
        g.addColorStop(0, '#3c3f45'); g.addColorStop(0.5, '#14161a'); g.addColorStop(1, '#2c2f35');
        ctx.fillStyle = g;
        ctx.fillRect(-260, -150, 520, 300);
        ctx.strokeStyle = 'rgba(217,180,91,0.5)'; ctx.lineWidth = 1.5; ctx.strokeRect(-260, -150, 520, 300);
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        for (let x = -240; x <= 240; x += 30) { ctx.beginPath(); ctx.moveTo(x, -150); ctx.lineTo(x, 150); ctx.stroke(); }
        ctx.fillStyle = 'rgba(233,201,122,0.85)'; ctx.font = '600 13px Montserrat, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('SS SHEET · 1600 × 900 MM', -348 * 0 + -252, -162);
      }
      // the piece
      let lift = 0, tilt = 0, slant = 0;
      if (step === 2) { lift = -local * 46; tilt = local * -0.05; slant = local * 0.14; }
      if (step >= 3) { lift = -46; tilt = -0.05; slant = 0.14 - (step === 3 ? local * 0.14 : 0.14); }
      ctx.save();
      ctx.translate(0, lift);
      ctx.rotate(tilt);
      ctx.transform(1, 0, slant, 1, 0, 0);
      if (step === 1) {
        // cutting outline + glowing head
        traceProfile(ctx, Math.max(0.001, local));
        ctx.strokeStyle = 'rgba(255,190,80,0.95)'; ctx.lineWidth = 3;
        ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 14; ctx.stroke(); ctx.shadowBlur = 0;
        const [hx, hy] = pointAlongProfile(local);
        ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();
        spawn(cx + hx * unit, cy + hy * unit, 3);
      } else if (step >= 2) {
        const done = step >= 4;
        const grad = ctx.createLinearGradient(-170, -95, 170, 115);
        if (done) {
          grad.addColorStop(0, '#f3dc9a'); grad.addColorStop(0.45, '#c39a3f'); grad.addColorStop(0.72, '#efd384'); grad.addColorStop(1, '#a67c2e');
        } else { grad.addColorStop(0, '#9aa0a8'); grad.addColorStop(1, '#565b63'); }
        ctx.beginPath();
        PROFILE.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
        ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
        ctx.strokeStyle = done ? 'rgba(255,225,150,0.9)' : 'rgba(220,228,238,0.75)'; ctx.lineWidth = 2; ctx.stroke();
        if (done && step === 4) {
          // polish shine sweep
          const sx = -220 + local * 460;
          const sg = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0);
          sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.35)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.save(); ctx.clip(); ctx.fillStyle = sg; ctx.fillRect(sx - 60, -130, 120, 280); ctx.restore();
          if (Math.random() < 0.5) spawn(cx + (Math.random() - 0.5) * 320 * unit, cy + (Math.random() - 0.5) * 200 * unit, 1);
        }
      }
      ctx.restore();
      // welding sparks at top corners
      if (step === 3) {
        for (const sx of [-146, 146]) {
          const wx = cx + sx * unit, wy = cy + (-95 + lift) * unit;
          const glow = ctx.createRadialGradient(wx, wy, 0, wx, wy, 26);
          glow.addColorStop(0, 'rgba(255,240,200,0.95)'); glow.addColorStop(1, 'rgba(255,160,40,0)');
          ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(wx, wy, 26, 0, Math.PI * 2); ctx.fill();
          spawn(wx, wy, 4);
        }
      }
      ctx.restore();
      ctx.fillStyle = 'rgba(233,201,122,0.9)'; ctx.font = '600 13px Montserrat, sans-serif'; ctx.textAlign = 'center';
      const labels = ['01 · RAW SHEET', '02 · LASER CUTTING', '03 · FORMED', '04 · WELDING', '05 · PVD GOLD'];
      ctx.fillText(labels[step], w / 2, h - 18);
      // sparks update
      const arr = sparks.current;
      for (let i = arr.length - 1; i >= 0; i--) {
        const s = arr[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.06; s.life -= 0.02;
        if (s.life <= 0) { arr.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(255,${Math.round(170 + s.life * 60)},70,${s.life})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.8 * s.life + 0.5, 0, Math.PI * 2); ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [inView, progressRef]);

  return (
    <div ref={wrapRef} className="ad-fab-stage">
      <canvas ref={ref} className="ad-canvas" aria-label="Animated fabrication sequence from raw sheet to gold finished frame" />
    </div>
  );
}

/* ---------------- 3 · Three.js product viewer ---------------- */
const FINISHES = [
  { name: 'Champagne Gold', color: 0xd8b25c, roughness: 0.24 },
  { name: 'Rose Gold', color: 0xdfa184, roughness: 0.28 },
  { name: 'Silver', color: 0xdcdfe3, roughness: 0.18 },
  { name: 'Black Titanium', color: 0x353638, roughness: 0.55 },
  { name: 'Bronze', color: 0xa87f4f, roughness: 0.32 },
];
export function ProductViewer({ finish: finishProp, onFinishChange }: { finish?: number; onFinishChange?: (i: number) => void } = {}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ finish: 0, exploded: false, autoRotate: true });
  const [internalFinish, setInternalFinish] = useState(0);
  const finish = Math.min(finishProp ?? internalFinish, FINISHES.length - 1);
  const setFinish = onFinishChange ?? setInternalFinish;
  const [exploded, setExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  useEffect(() => { stateRef.current = { finish, exploded, autoRotate }; }, [finish, exploded, autoRotate]);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
      if (disposed || !mountRef.current) return;
      const mount = mountRef.current;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.95;
      mount.appendChild(renderer.domElement);
      renderer.domElement.className = 'ad-three-canvas';
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(4.0, 2.55, 5.1);
      camera.lookAt(0, 0.9, 0);
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      } catch { /* lights below still give a readable metal */ }
      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const key = new THREE.DirectionalLight(0xffe9bb, 1.5); key.position.set(4, 6, 3); scene.add(key);
      const rim = new THREE.DirectionalLight(0xbfd4ff, 1.1); rim.position.set(-5, 3, -4); scene.add(rim);

      const mat = new THREE.MeshStandardMaterial({ color: FINISHES[0].color, metalness: 1, roughness: FINISHES[0].roughness, envMapIntensity: 0.85 });
      const topSurfMat = new THREE.MeshStandardMaterial({ color: 0x6e551f, metalness: 0.65, roughness: 0.6, envMapIntensity: 0.25 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, metalness: 0.4, roughness: 0.6 });
      const group = new THREE.Group(); scene.add(group);
      const topGroup = new THREE.Group(); const stemGroup = new THREE.Group(); const baseGroup = new THREE.Group();
      const top = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.15, 72), mat); top.position.y = 1.78; topGroup.add(top);
      const topSurface = new THREE.Mesh(new THREE.CylinderGeometry(1.82, 1.82, 0.025, 72), topSurfMat); topSurface.position.y = 1.865; topGroup.add(topSurface);
      const inlay = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.032, 12, 96), mat); inlay.rotation.x = Math.PI / 2; inlay.position.y = 1.78; topGroup.add(inlay);
      // slim straight column stem — taller table proportions, reads as furniture
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 1.52, 48), mat); stem.position.y = 0.95; stemGroup.add(stem);
      const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.5, 0.24, 48), mat); flare.position.y = 0.26; stemGroup.add(flare);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.04, 12, 48), darkMat); collar.rotation.x = Math.PI / 2; collar.position.y = 1.62; stemGroup.add(collar);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.74, 0.11, 64), mat); base.position.y = 0.13; baseGroup.add(base);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(2.7, 64), new THREE.MeshBasicMaterial({ color: 0xd8b25c, transparent: true, opacity: 0.04 }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = 0.02; scene.add(floor);
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.62, 2.7, 96), new THREE.MeshBasicMaterial({ color: 0xd8b25c, transparent: true, opacity: 0.22, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; scene.add(ring);
      group.add(topGroup, stemGroup, baseGroup);

      // gold dust particles
      const pCount = 420;
      const pos = new Float32Array(pCount * 3); const vel: [number, number, number][] = [];
      for (let i = 0; i < pCount; i++) {
        const r = 2 + Math.random() * 3.6, a = Math.random() * Math.PI * 2;
        pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.random() * 3.4; pos[i * 3 + 2] = Math.sin(a) * r;
        vel.push([(Math.random() - 0.5) * 0.01, Math.random() * 0.006 + 0.002, (Math.random() - 0.5) * 0.01]);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xe9c95e, size: 0.035, transparent: true, opacity: 0.8 }));
      scene.add(points);
      let burst = 0;

      let rotY = 0.5, rotX = 0.0, dragging = false, lastX = 0, lastY = 0;
      const el = renderer.domElement;
      const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; el.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        rotY += (e.clientX - lastX) * 0.012;
        rotX = Math.max(-0.5, Math.min(0.6, rotX + (e.clientY - lastY) * 0.006));
        lastX = e.clientX; lastY = e.clientY;
      };
      const up = () => { dragging = false; };
      el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

      const resize = () => {
        const w = mount.clientWidth, h = mount.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize); ro.observe(mount);
      let raf = 0; let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
      io.observe(mount);
      let lastFinish = 0;
      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || disposed) return;
        const st = stateRef.current;
        if (st.finish !== lastFinish) {
          lastFinish = st.finish;
          mat.color.setHex(FINISHES[st.finish].color);
          mat.roughness = FINISHES[st.finish].roughness;
          const c = new THREE.Color(FINISHES[st.finish].color).multiplyScalar(0.45);
          topSurfMat.color.copy(c);
          burst = 1;
        }
        if (st.autoRotate && !dragging && !reducedMotion()) rotY += 0.006;
        group.rotation.y = rotY; group.rotation.x = rotX * 0.35;
        const ex = st.exploded ? 1 : 0;
        topGroup.position.y += (ex * 0.95 - topGroup.position.y) * 0.08;
        baseGroup.position.y += (ex * -0.35 - baseGroup.position.y) * 0.08;
        stemGroup.position.y += (ex * 0.12 - stemGroup.position.y) * 0.08;
        const arr = pGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pCount; i++) {
          let y = arr.getY(i) + vel[i][1];
          if (y > 3.6) y = 0.05;
          arr.setY(i, y);
          if (burst > 0) {
            const x = arr.getX(i), z = arr.getZ(i);
            const l = Math.hypot(x, z) || 1;
            arr.setX(i, x + (x / l) * burst * 0.05); arr.setZ(i, z + (z / l) * burst * 0.05);
          }
        }
        burst = Math.max(0, burst - 0.03);
        arr.needsUpdate = true;
        points.material.opacity = 0.55 + burst * 0.45;
        renderer.render(scene, camera);
        clock.getDelta();
      };
      tick();
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        scene.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
        });
        renderer.dispose();
        if (el.parentElement === mount) mount.removeChild(el);
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div className="ad-viewer">
      <div ref={mountRef} className="ad-three-mount" aria-label="Interactive 3D dining table. Drag to rotate." />
      <div className="ad-viewer-ui">
        <p className="ad-hint">Drag to rotate · Auto-rotate on</p>
        <div className="ad-finishes" role="group" aria-label="PVD finish">
          {FINISHES.map((f, i) => (
            <button key={f.name} type="button" className={finish === i ? 'is-on' : ''} onClick={() => setFinish(i)}>
              <span className="ad-swatch" style={{ background: `linear-gradient(135deg,#${f.color.toString(16).padStart(6, '0')},#7a5c1e)` }} />
              {f.name}
            </button>
          ))}
        </div>
        <div className="ad-viewer-actions">
          <button type="button" className={exploded ? 'is-on' : ''} onClick={() => setExploded(!exploded)}>Exploded view</button>
          <button type="button" className={autoRotate ? 'is-on' : ''} onClick={() => setAutoRotate(!autoRotate)}>Auto-rotate</button>
        </div>
        <p className="ad-viewer-note">Aurelia dining table · {FINISHES[finish].name} SS PVD{exploded ? ' · exploded view' : ''}</p>
      </div>
    </div>
  );
}

/* ---------------- 4 · Constellation navigation ---------------- */
/* Real Tables subcategories from src/lib/sitemap.ts — clicking a node opens that subcategory page. */
const SUBS = [
  { name: 'Dining Tables', label: 'Dining', designs: '50 designs · DT · live master page', path: '/ss-pvd-furniture/tables/dining-tables' },
  { name: 'Centre & Coffee Tables', label: 'Centre & Coffee', designs: '50 designs · CT', path: '' },
  { name: 'Console Tables', label: 'Console', designs: '50 designs · CN', path: '' },
  { name: 'Side & End Tables', label: 'Side & End', designs: '50 designs · SE', path: '' },
  { name: 'Nesting Tables', label: 'Nesting', designs: '50 designs · NT', path: '' },
  { name: 'Bedside Tables', label: 'Bedside', designs: '50 designs · BS', path: '' },
  { name: 'Dressing Tables', label: 'Dressing', designs: '50 designs · DR', path: '' },
  { name: 'Bar Tables', label: 'Bar', designs: '50 designs · BT', path: '' },
  { name: 'Office & Meeting Tables', label: 'Office & Meeting', designs: '50 designs · OM', path: '' },
];
export type ConstellationItem = { name: string; label: string; designs: string; path: string };
export function Constellation({ items = SUBS, hubLabel = 'TABLES' }: { items?: ConstellationItem[]; hubLabel?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>();
  const [selected, setSelected] = useState(0);
  const selRef = useRef(0); useEffect(() => { selRef.current = selected; }, [selected]);
  const nodePos = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    let raf = 0;
    let dims = { w: 0, h: 0, ctx: null as CanvasRenderingContext2D | null };
    const resize = () => { dims = fitCanvas(canvas); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement as HTMLElement);
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!inView) return;
      const { ctx, w, h } = dims; if (!ctx || !w) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      const rx = Math.min(w * 0.36, 340), ry = Math.min(h * 0.34, 210);
      const t = reducedMotion() ? 0 : now / 1000;
      const pos = items.map((_, i) => {
        const a = (i / items.length) * Math.PI * 2 - Math.PI / 2 + Math.sin(t * 0.25) * 0.12;
        return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry + Math.sin(t * 0.9 + i) * 4 };
      });
      nodePos.current = pos;
      // links + pulses
      pos.forEach((p, i) => {
        ctx.strokeStyle = i === selRef.current ? 'rgba(233,201,122,0.85)' : 'rgba(217,180,91,0.28)';
        ctx.lineWidth = i === selRef.current ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo((cx + p.x) / 2, (cy + p.y) / 2 - 22, p.x, p.y); ctx.stroke();
        for (let k = 0; k < 2; k++) {
          const u = (t * 0.22 + i * 0.17 + k * 0.5) % 1;
          const mx = (1 - u) * (1 - u) * cx + 2 * (1 - u) * u * ((cx + p.x) / 2) + u * u * p.x;
          const my = (1 - u) * (1 - u) * cy + 2 * (1 - u) * u * ((cy + p.y) / 2 - 22) + u * u * p.y;
          ctx.fillStyle = 'rgba(255,214,120,0.95)';
          ctx.beginPath(); ctx.arc(mx, my, 2.4, 0, Math.PI * 2); ctx.fill();
        }
      });
      // centre hub
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 54);
      cg.addColorStop(0, 'rgba(243,220,154,0.95)'); cg.addColorStop(0.55, 'rgba(195,154,63,0.55)'); cg.addColorStop(1, 'rgba(195,154,63,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f3dc9a'; ctx.font = '600 13px Montserrat, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(hubLabel, cx, cy + 4);
      pos.forEach((p, i) => {
        const on = i === selRef.current;
        ctx.fillStyle = on ? '#f3dc9a' : 'rgba(217,180,91,0.75)';
        ctx.beginPath(); ctx.arc(p.x, p.y, on ? 10 : 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = on ? 'rgba(243,220,154,0.5)' : 'rgba(217,180,91,0.25)';
        ctx.beginPath(); ctx.arc(p.x, p.y, on ? 18 : 13, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = on ? '#f6e7bb' : 'rgba(238,225,190,0.8)';
        ctx.font = '600 12px Montserrat, sans-serif';
        ctx.fillText(items[i].label.toUpperCase(), p.x, p.y - 24);
      });
    };
    raf = requestAnimationFrame(draw);
    const pick = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      nodePos.current.forEach((p, i) => { if (Math.hypot(x - p.x, y - p.y) < 34) setSelected(i); });
    };
    canvas.addEventListener('pointerdown', pick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointerdown', pick); };
  }, [inView, items, hubLabel]);

  const current = items[selected] ?? items[0];
  return (
    <div ref={wrapRef} className="ad-constellation">
      <canvas ref={ref} className="ad-canvas" aria-label={`Constellation of ${hubLabel.toLowerCase()} subcategories around a central ${hubLabel} hub. Click a node.`} />
      <div className="ad-selected-card">
        <b>{current.name}</b>
        <span>{current.designs}</span>
        {current.path && <a className="ad-card-link" href={current.path}>Open {current.name} page →</a>}
      </div>
      <div className="ad-chips">
        {items.map((s, i) => (
          <button key={s.name} type="button" className={selected === i ? 'is-on' : ''} onClick={() => setSelected(i)}>{s.name}</button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 5 · Project map ---------------- */
/* Real city coordinates (lon/lat); lx/ly nudge labels where cities cluster. */
const CITIES = [
  { name: 'Delhi', lon: 77.21, lat: 28.61, lx: 0, ly: -16, project: 'Luxury residence — NCR' },
  { name: 'Jaipur', lon: 75.79, lat: 26.91, lx: 0, ly: -14, project: 'Boutique hotel lobby' },
  { name: 'Ahmedabad', lon: 72.60, lat: 23.03, lx: -6, ly: -14, project: 'Corporate office floors' },
  { name: 'Mumbai', lon: 72.88, lat: 19.08, lx: -40, ly: -8, project: 'Sea-facing apartment interiors' },
  { name: 'Pune', lon: 73.86, lat: 18.52, lx: 38, ly: 10, project: 'Villa furniture package' },
  { name: 'Goa', lon: 74.12, lat: 15.50, lx: -26, ly: 18, project: 'Resort & café fit-out' },
  { name: 'Hyderabad', lon: 78.39, lat: 17.39, lx: 48, ly: -6, project: 'Hospitality interiors' },
  { name: 'Bengaluru', lon: 77.59, lat: 12.97, lx: -44, ly: 12, project: 'Tech-park workspace' },
  { name: 'Chennai', lon: 80.27, lat: 13.08, lx: 40, ly: 14, project: 'Residential towers' },
  { name: 'Kolkata', lon: 88.36, lat: 22.57, lx: 0, ly: -16, project: 'Heritage home restoration' },
];
/* Actual India border ring (lon/lat, Natural Earth via johan/world.geo.json IND.geo.json, 136 pts). */
const INDIA_OUTLINE: [number, number][] = [[77.84,35.49],[78.91,34.32],[78.81,33.51],[79.21,32.99],[79.18,32.48],[78.46,32.62],[78.74,31.52],[79.72,30.88],[81.11,30.18],[80.48,29.73],[80.09,28.79],[81.06,28.42],[82.00,27.93],[83.30,27.36],[84.68,27.23],[85.25,26.73],[86.02,26.63],[87.23,26.40],[88.06,26.41],[88.17,26.81],[88.04,27.45],[88.12,27.88],[88.73,28.09],[88.81,27.30],[88.84,27.10],[89.74,26.72],[90.37,26.88],[91.22,26.81],[92.03,26.84],[92.10,27.45],[91.70,27.77],[92.50,27.90],[93.41,28.64],[94.57,29.28],[95.40,29.03],[96.12,29.45],[96.59,28.83],[96.25,28.41],[97.33,28.26],[97.40,27.88],[97.05,27.70],[97.13,27.08],[96.42,27.26],[95.12,26.57],[95.16,26.00],[94.60,25.16],[94.55,24.68],[94.11,23.85],[93.33,24.08],[93.29,23.04],[93.06,22.70],[93.17,22.28],[92.67,22.04],[92.15,23.63],[91.87,23.62],[91.71,22.99],[91.16,23.50],[91.47,24.07],[91.92,24.13],[92.38,24.98],[91.80,25.15],[90.87,25.13],[89.92,25.27],[89.83,25.97],[89.36,26.01],[88.56,26.45],[88.21,25.77],[88.93,25.24],[88.31,24.87],[88.08,24.50],[88.70,24.23],[88.53,23.63],[88.88,22.88],[89.03,22.06],[88.89,21.69],[88.21,21.70],[86.98,21.50],[87.03,20.74],[86.50,20.15],[85.06,19.48],[83.94,18.30],[83.19,17.67],[82.19,17.02],[82.19,16.56],[81.69,16.31],[80.79,15.95],[80.32,15.90],[80.03,15.14],[80.23,13.84],[80.29,13.01],[79.86,12.06],[79.86,10.36],[79.34,10.31],[78.89,9.55],[79.19,9.22],[78.28,8.93],[77.94,8.25],[77.54,7.97],[76.59,8.90],[76.13,10.30],[75.75,11.31],[75.40,11.78],[74.86,12.74],[74.62,13.99],[74.44,14.62],[73.53,15.99],[73.12,17.93],[72.82,19.21],[72.82,20.42],[72.63,21.36],[71.18,20.76],[70.47,20.88],[69.16,22.09],[69.64,22.45],[69.35,22.84],[68.18,23.69],[68.84,24.36],[71.04,24.36],[70.84,25.22],[70.28,25.72],[70.17,26.49],[69.51,26.94],[70.62,27.99],[71.78,27.91],[72.82,28.96],[73.45,29.98],[74.42,30.98],[74.41,31.69],[75.26,32.27],[74.45,32.76],[74.10,33.44],[73.75,34.32],[74.24,34.75],[75.76,34.50],[76.87,34.65],[77.84,35.49]];
export type MapCity = { name: string; lon: number; lat: number; lx: number; ly: number; project: string };
export function ProjectMap({ cities = CITIES }: { cities?: MapCity[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>();
  const defaultSel = Math.min(3, Math.max(0, cities.length - 1));
  const [selected, setSelected] = useState(defaultSel);
  const selRef = useRef(defaultSel); useEffect(() => { selRef.current = selected; }, [selected]);
  const posRef = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    let raf = 0;
    let dims = { w: 0, h: 0, ctx: null as CanvasRenderingContext2D | null };
    const resize = () => { dims = fitCanvas(canvas); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement as HTMLElement);
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!inView) return;
      const { ctx, w, h } = dims; if (!ctx || !w) return;
      ctx.clearRect(0, 0, w, h);
      const t = reducedMotion() ? 0 : now / 1000;
      // fit the real lon/lat outline into the canvas, preserving aspect
      const MID_LON = 82.79, MID_LAT = 21.73;
      const fit = Math.min((w * 0.9) / 29.22, (h * 0.92) / 27.53);
      const X = (lon: number) => w / 2 + (lon - MID_LON) * fit;
      const Y = (lat: number) => h / 2 - (lat - MID_LAT) * fit;
      // faint border
      ctx.beginPath();
      INDIA_OUTLINE.forEach(([lon, lat], i) => { if (i === 0) ctx.moveTo(X(lon), Y(lat)); else ctx.lineTo(X(lon), Y(lat)); });
      ctx.closePath();
      ctx.fillStyle = 'rgba(217,180,91,0.05)'; ctx.fill();
      ctx.strokeStyle = 'rgba(217,180,91,0.45)'; ctx.lineWidth = 1.4; ctx.stroke();
      const pos = cities.map((c) => ({ x: X(c.lon), y: Y(c.lat) }));
      posRef.current = pos;
      const hub = pos[selRef.current] ?? pos[0];
      if (!hub) return;
      // arcs from hub
      pos.forEach((p, i) => {
        if (i === selRef.current) return;
        const mx = (hub.x + p.x) / 2, my = Math.min(hub.y, p.y) - 46;
        ctx.strokeStyle = 'rgba(217,180,91,0.35)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(hub.x, hub.y); ctx.quadraticCurveTo(mx, my, p.x, p.y); ctx.stroke();
        const u = (t * 0.3 + i * 0.13) % 1;
        const px = (1 - u) * (1 - u) * hub.x + 2 * (1 - u) * u * mx + u * u * p.x;
        const py = (1 - u) * (1 - u) * hub.y + 2 * (1 - u) * u * my + u * u * p.y;
        ctx.fillStyle = 'rgba(255,214,120,0.95)';
        ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
      });
      pos.forEach((p, i) => {
        const on = i === selRef.current;
        const pulse = on ? 1 + Math.sin(t * 3) * 0.18 : 1;
        ctx.fillStyle = on ? '#f3dc9a' : 'rgba(217,180,91,0.8)';
        ctx.beginPath(); ctx.arc(p.x, p.y, (on ? 8 : 5.5) * pulse, 0, Math.PI * 2); ctx.fill();
        if (on) { ctx.strokeStyle = 'rgba(243,220,154,0.45)'; ctx.beginPath(); ctx.arc(p.x, p.y, 17 * pulse, 0, Math.PI * 2); ctx.stroke(); }
        ctx.fillStyle = on ? '#f6e7bb' : 'rgba(238,225,190,0.75)';
        ctx.font = '600 11px Montserrat, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(cities[i].name.toUpperCase(), p.x + cities[i].lx, p.y + cities[i].ly);
      });
    };
    raf = requestAnimationFrame(draw);
    const pick = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      let best = -1, bd = 1e9;
      posRef.current.forEach((p, i) => { const d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; best = i; } });
      if (best >= 0 && bd < 42) setSelected(best);
    };
    canvas.addEventListener('pointerdown', pick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointerdown', pick); };
  }, [inView, cities]);

  const current = cities[selected] ?? cities[0];
  return (
    <div ref={wrapRef} className="ad-map">
      <canvas ref={ref} className="ad-canvas" aria-label="Map of project cities with glowing hubs. Click a city." />
      <div className="ad-selected-card">
        <b>{current.name}</b>
        <span>{current.project}</span>
      </div>
    </div>
  );
}

/* ---------------- 6 · Particle gauges ---------------- */
export function Gauge({ value, suffix, label, arc }: { value: number; suffix: string; label: string; arc: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>();
  const started = useRef<number | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    let raf = 0;
    let dims = { w: 0, h: 0, ctx: null as CanvasRenderingContext2D | null };
    const resize = () => {
      // 2x supersampling so the circular path renders smooth even on 1x displays
      const f = fitCanvas(canvas);
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * 2;
      canvas.width = Math.max(1, Math.round(f.w * dpr));
      canvas.height = Math.max(1, Math.round(f.h * dpr));
      const ctx2 = canvas.getContext('2d');
      if (ctx2) ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      dims = { ctx: ctx2, w: f.w, h: f.h };
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement as HTMLElement);
    const grains = Array.from({ length: 260 }, (_, i) => i / 260);
    const sparks: { dx: number; dy: number; vx: number; vy: number; life: number }[] = [];
    let hoverScale = 1;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => { pointer.current = null; };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!inView) { started.current = null; return; } // replay the count-up on every entry into view
      const { ctx, w, h } = dims; if (!ctx || !w) return;
      const still = reducedMotion();
      const tt = still ? 0 : now;
      if (started.current === null) started.current = now;
      // looping count-up: fill over 2.8s, hold, then repeat every 9s while visible
      const elapsed = now - started.current;
      const cycleT = still ? 9999 : elapsed % 9000;
      const raw = still ? 1 : Math.min(1, cycleT / 2800);
      const e = 1 - Math.pow(1 - raw, 3);
      const target = arc * e;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      hoverScale += ((pointer.current ? 1.06 : 1) - hoverScale) * 0.12;
      const R = Math.min(w, h) * 0.38 * hoverScale;
      const START = Math.PI * 0.75, SWEEP = Math.PI * 1.5;
      // track
      ctx.strokeStyle = 'rgba(217,180,91,0.16)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, R, START, START + SWEEP); ctx.stroke();
      // solid progress arc under the particles so the fill always reads clearly
      if (target > 0.001) {
        ctx.save();
        ctx.strokeStyle = '#d9b45b'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(233,201,122,0.8)'; ctx.shadowBlur = 3;
        ctx.beginPath(); ctx.arc(cx, cy, R, START, START + SWEEP * target); ctx.stroke();
        ctx.restore();
      }
      // light pulse travelling around the filled arc (continuous motion at rest)
      if (!still && target > 0.05) {
        const pf = (tt / 3400) % 1;
        const pa = START + pf * SWEEP * target;
        const fade = Math.sin(Math.PI * pf);
        ctx.save();
        ctx.strokeStyle = `rgba(255,232,170,${0.75 * fade})`; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(255,214,120,0.9)'; ctx.shadowBlur = 5;
        ctx.beginPath(); ctx.arc(cx, cy, R, Math.max(START, pa - SWEEP * 0.05), Math.min(START + SWEEP * target, pa + SWEEP * 0.05)); ctx.stroke();
        ctx.restore();
      }
      // twinkling grains; brighten and stir near the pointer
      const px = pointer.current?.x ?? -9999, py = pointer.current?.y ?? -9999;
      for (const g of grains) {
        if (g > target) break;
        const a = START + g * SWEEP;
        const tail = Math.max(0, 1 - (target - g) * 6);
        const tw = still ? 0.5 : 0.5 + 0.5 * Math.sin(tt / 520 + g * 52);
        // grains sit exactly on the circle (twinkle is alpha-only) so the ring path stays true
        let gx = cx + Math.cos(a) * R, gy = cy + Math.sin(a) * R;
        const dx = gx - px, dy = gy - py, d2 = dx * dx + dy * dy;
        let stir = 0;
        if (d2 < 3600 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          stir = (60 - d) / 60;
          gx += (dx / d) * stir * 6; gy += (dy / d) * stir * 6;
        }
        const alpha = Math.min(1, 0.22 + tail * 0.4 + tw * 0.38 + stir * 0.5);
        ctx.fillStyle = `rgba(246,225,160,${alpha})`;
        ctx.beginPath(); ctx.arc(gx, gy, 1.0 + tail * 0.5 + stir * 1.2, 0, Math.PI * 2); ctx.fill();
      }
      // sparks drifting off the ring while filled
      if (!still && raw >= 1 && Math.random() < 0.08 && sparks.length < 40) {
        const a = START + Math.random() * SWEEP * target;
        const out = 0.12 + Math.random() * 0.3;
        sparks.push({ dx: Math.cos(a) * R, dy: Math.sin(a) * R, vx: Math.cos(a) * out + (Math.random() - 0.5) * 0.2, vy: Math.sin(a) * out - 0.4 - Math.random() * 0.3, life: 1 });
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.dx += s.vx; s.dy += s.vy; s.vy -= 0.006; s.life -= 0.016;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(255,${Math.round(190 + s.life * 50)},110,${s.life * 0.9})`;
        ctx.beginPath(); ctx.arc(cx + s.dx, cy + s.dy, 0.7 + s.life * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      // pulsing glowing head at the arc end
      if (target > 0.001) {
        const ha = START + SWEEP * target;
        const hx = cx + Math.cos(ha) * R, hy = cy + Math.sin(ha) * R;
        const hr = still ? 12 : 11 + Math.sin(tt / 280) * 3.5;
        const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
        hg.addColorStop(0, 'rgba(255,240,200,0.95)'); hg.addColorStop(1, 'rgba(255,190,80,0)');
        ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f3dc9a'; ctx.font = `600 ${Math.round(Math.min(w, h) * 0.21)}px Montserrat, sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(value * e)}${suffix}`, cx, cy + Math.min(w, h) * 0.08);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave); };
  }, [inView, value, suffix, arc]);
  const replay = () => { started.current = null; };
  return (
    <div
      ref={wrapRef}
      className="ad-gauge"
      role="button"
      tabIndex={0}
      title="Click to replay the count-up"
      aria-label={`${value}${suffix} ${label} — activate to replay animation`}
      onClick={replay}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); } }}
    >
      <canvas ref={ref} className="ad-canvas" aria-label={`${value}${suffix} ${label}`} />
      <p>{label}</p>
      <span className="ad-gauge-replay">↻ Hover to stir · Click to replay</span>
    </div>
  );
}

/* ---------------- Pages (one concept per page) ---------------- */
const DEMO_LINKS = [
  { slug: '', label: 'Overview', path: '/animation-preview' },
  { slug: 'hero', label: 'Particle Hero', path: '/animation-preview/hero' },
  { slug: 'fabrication', label: 'Fabrication', path: '/animation-preview/fabrication' },
  { slug: 'product-3d', label: '3D Product', path: '/animation-preview/product-3d' },
  { slug: 'constellation', label: 'Constellation', path: '/animation-preview/constellation' },
  { slug: 'map', label: 'Project Map', path: '/animation-preview/map' },
  { slug: 'gauges', label: 'Gauges & CTA', path: '/animation-preview/gauges' },
];

function DemoShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="animation-demo">
      <SiteHeader />
      {/* In-content concept switcher (not a second header bar) */}
      <nav className="ad-concept-nav" aria-label="Animation concepts">
        <span>Concepts</span>
        {DEMO_LINKS.map((l) => (
          <a key={l.slug} href={l.path} className={active === l.slug ? 'is-on' : ''}>{l.label}</a>
        ))}
      </nav>
      {children}
      <footer className="ad-footer">
        <span>SteelX Décor — animation concept demo</span>
        <span>Hero particles · Scroll fabrication · Three.js 3D · Constellation · Map · Gauges</span>
      </footer>
    </div>
  );
}

const HUB_CARDS = [
  { num: '01', title: 'Particle Hero', path: '/animation-preview/hero', desc: 'Gold particles assemble into rotating 3D metalwork forms — table, staircase, railing, chandelier — then dissolve and re-form as the next. Click to skip ahead.' },
  { num: '02', title: 'Fabrication Sequence', path: '/animation-preview/fabrication', desc: 'Scroll-pinned build: raw sheet → laser cut with sparks → formed → welded → PVD gold polish.' },
  { num: '03', title: '3D Product Viewer', path: '/animation-preview/product-3d', desc: 'Real-time Three.js table. Drag to rotate, switch PVD finishes, pull it apart with exploded view.' },
  { num: '04', title: 'Constellation Navigation', path: '/animation-preview/constellation', desc: 'Tables subcategories as connected nodes. Click a node to open its real subcategory page.' },
  { num: '05', title: 'Project Map', path: '/animation-preview/map', desc: 'Actual India outline with glowing project-city hubs and arcs of light. Click a city.' },
  { num: '06', title: 'Particle Gauges & CTA', path: '/animation-preview/gauges', desc: '150+ / 99% / 6 drawn as filling particle rings. Scroll into view — or click a gauge to replay.' },
];

export function AnimationDemoHub() {
  return (
    <DemoShell active="">
      <section className="ad-section ad-hub">
        <p className="ad-eyebrow">Animation concepts — pick one</p>
        <h2>Six concepts, six pages.</h2>
        <p className="ad-section-lead">Each concept now has its own page showing only its own content. Open one, judge it, come back here for the next.</p>
        <div className="ad-hub-grid">
          {HUB_CARDS.map((c) => (
            <a key={c.path} className="ad-hub-card" href={c.path}>
              <span className="ad-hub-num">{c.num}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <span className="ad-hub-open">Open page →</span>
            </a>
          ))}
        </div>
      </section>
    </DemoShell>
  );
}

export function HeroDemoPage() {
  return (
    <DemoShell active="hero">
      <section className="ad-hero">
        <HeroCanvas />
        <div className="ad-hero-copy">
          <p className="ad-eyebrow">01 · PARTICLE HERO</p>
          <h1>Steel, brought<br />to life in motion.</h1>
          <p className="ad-lead">A thousand gold particles drift in and assemble into rotating 3D metalwork forms — a dining table, a staircase, a railing and a chandelier — then scatter apart and re-assemble into the next one. Move your mouse — the metal reacts. Click the scene to jump to the next form.</p>
          <div className="ad-cta-row">
            <a className="ad-btn-gold" href="/animation-preview/fabrication">Watch fabrication</a>
            <a className="ad-btn-ghost" href="/animation-preview/product-3d">Try the 3D product</a>
          </div>
        </div>
        <p className="ad-scroll-hint">This demo page contains only the hero concept</p>
      </section>
    </DemoShell>
  );
}

/* Scroll-pinned fabrication section, reusable on real pages (contact/about). */
export function FabricationMotionSection() {
  const fabRef = useRef<HTMLDivElement>(null);
  const fabProgress = useRef(0);
  const [fabStep, setFabStep] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = fabRef.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      fabProgress.current = p;
      const s = Math.min(4, Math.floor(p * 5));
      setFabStep((prev) => (prev === s ? prev : s));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="ad-fab" ref={fabRef} aria-label="Fabrication process animation">
      <p className="ad-eyebrow ad-eyebrow-center">From raw sheet to finished gold</p>
      <div className="ad-fab-sticky">
        <div className="ad-fab-copy">
          <h2>From raw sheet<br />to finished gold.</h2>
          {FAB_STEPS.map((s, i) => (
            <div key={s.title} className={`ad-fab-step${fabStep === i ? ' is-on' : ''}`}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <div><h3>{s.title}</h3><p>{s.body}</p></div>
            </div>
          ))}
        </div>
        <FabricationCanvas progressRef={fabProgress} />
      </div>
    </section>
  );
}

export function FabricationDemoPage() {
  return (
    <DemoShell active="fabrication">
      <section className="ad-section">
        <p className="ad-eyebrow">02 · FABRICATION — REALISTIC 3D VERSION</p>
        <h2>From raw sheet to finished gold.</h2>
        <p className="ad-section-lead">A realistic 3D model replaces the flat drawing: a brushed-steel sheet, a laser gantry cutting the tabletop disc with flying sparks, the pedestal blank rolled into a tube, a welding torch laying seam beads, and final assembly in Champagne Gold PVD. It auto-plays and loops — scrub the timeline, jump between steps, or drag the scene to orbit.</p>
        <Fabrication3D />
      </section>
    </DemoShell>
  );
}

export function ProductDemoPage() {
  return (
    <DemoShell active="product-3d">
      <section className="ad-section">
        <p className="ad-eyebrow">03 · INTERACTIVE 3D PRODUCT VIEWER</p>
        <h2>Pick a finish. Watch the metal change.</h2>
        <p className="ad-section-lead">A real-time 3D model — drag to rotate, switch PVD finishes, or pull it apart with the exploded view. On the live product pages this replaces photo tinting.</p>
        <ProductViewer />
      </section>
    </DemoShell>
  );
}

export function ConstellationDemoPage() {
  return (
    <DemoShell active="constellation">
      <section className="ad-section">
        <p className="ad-eyebrow">04 · CONSTELLATION NAVIGATION</p>
        <h2>Collections as a network of light.</h2>
        <p className="ad-section-lead">The nine real Tables subcategories orbit the Tables hub, pulses of light travel along gold links. Click a node to select it — Dining Tables opens its live subcategory page.</p>
        <Constellation />
      </section>
    </DemoShell>
  );
}

export function MapDemoPage() {
  return (
    <DemoShell active="map">
      <section className="ad-section">
        <p className="ad-eyebrow">05 · PROJECT MAP</p>
        <h2>Where the work lives.</h2>
        <p className="ad-section-lead">Drawn from actual India border coordinates, with project cities placed at their real lon/lat positions. Glowing hubs, arcs of light between them — click a city to see its project.</p>
        <ProjectMap />
      </section>
    </DemoShell>
  );
}

export function GaugesDemoPage() {
  const [sent, setSent] = useState(false);
  return (
    <DemoShell active="gauges">
      <section className="ad-section ad-stats-section">
        <p className="ad-eyebrow">06 · PARTICLE GAUGES &amp; CTA</p>
        <h2>Numbers that fill with light.</h2>
        <p className="ad-section-lead">Each ring loops its count-up while you watch, then keeps shimmering — twinkling particles, a pulse of light travelling the ring, and sparks drifting off it. Hover over a gauge to stir its particles; click to replay the count instantly. (Demo note: these pages ignore the OS reduced-motion setting so the movement is visible — a production page would respect it.)</p>
        <div className="ad-gauges">
          <Gauge value={150} suffix="+" label="Projects delivered" arc={1} />
          <Gauge value={99} suffix="%" label="On-time delivery" arc={0.99} />
          <Gauge value={6} suffix="" label="PVD finishes" arc={1} />
        </div>
        <div className="ad-cta-card">
          <h2>Start your piece</h2>
          <p>{sent ? 'Thank you — we usually reply within one working day. (Demo: nothing was sent.)' : 'Tell us about your space and we will draw the first sketch.'}</p>
          <button type="button" className="ad-btn-gold" disabled={sent} onClick={() => setSent(true)}>
            {sent ? '✓ Enquiry received (demo)' : 'Send an enquiry'}
          </button>
        </div>
      </section>
    </DemoShell>
  );
}

/* Back-compat alias: the former single-page demo now lives on the hub page. */
export function AnimationDemo() {
  return <AnimationDemoHub />;
}

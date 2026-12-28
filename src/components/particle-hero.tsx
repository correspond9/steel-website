import { useEffect, useRef, useState } from 'react';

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
